import { useState, useEffect, useRef, useCallback } from 'react';
import type { Campaign, WorkflowNode } from '../data/campaignData';
import { getNode } from '../data/campaignData';

export interface WorkflowAnimationState {
  activeNodeIds: Set<string>;
  currentPreviewNode: WorkflowNode | null;
  phase: 'idle' | 'activating' | 'running' | 'complete';
  showNodes: boolean;
  showEnergy: boolean;
}

interface AnimationConfig {
  /** Delay before showing nodes (ms) */
  nodeShowDelay?: number;
  /** Delay before showing energy line (ms) */
  energyShowDelay?: number;
  /** Time between activating each node (ms) */
  nodeInterval?: number;
  /** Delay after activation burst finishes (ms) */
  burstDuration?: number;
  /** Time to wait before starting animation after campaign switch (ms) */
  startDelay?: number;
  /** Time to wait after completion before looping (ms) */
  loopDelay?: number;
  /** Callback when a node with a preview becomes active */
  onAutoScroll?: (node: WorkflowNode) => void;
}

const defaults: Required<Omit<AnimationConfig, 'onAutoScroll'>> = {
  nodeShowDelay: 400,
  energyShowDelay: 600,
  nodeInterval: 800,
  burstDuration: 600,
  startDelay: 0,
  loopDelay: 3500,
};

/**
 * Single requestAnimationFrame-based animation controller.
 * Replaces 15-16 setTimeout timers with one RAF loop that tracks elapsed time.
 */
export function useWorkflowAnimation(
  campaign: Campaign,
  config: AnimationConfig = {},
): WorkflowAnimationState {
  const cfg = { ...defaults, ...config };

  const [state, setState] = useState<WorkflowAnimationState>({
    activeNodeIds: new Set(),
    currentPreviewNode: null,
    phase: 'idle',
    showNodes: false,
    showEnergy: false,
  });

  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const campaignRef = useRef<Campaign>(campaign);
  const configRef = useRef(cfg);
  const onAutoScrollRef = useRef(config.onAutoScroll);

  // Keep refs current
  campaignRef.current = campaign;
  configRef.current = cfg;
  onAutoScrollRef.current = config.onAutoScroll;

  const stopAnimation = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const startAnimation = useCallback(() => {
    stopAnimation();

    const camp = campaignRef.current;
    const c = configRef.current;
    const path = camp.animationPath;
    const totalPathDuration = c.startDelay + c.burstDuration + path.length * c.nodeInterval;

    // Reset state
    setState({
      activeNodeIds: new Set(),
      currentPreviewNode: null,
      phase: 'activating',
      showNodes: false,
      showEnergy: false,
    });

    startTimeRef.current = performance.now();
    let lastActivatedIndex = -1;
    let nodesShown = false;
    let energyShown = false;
    let completeFired = false;

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;

      // Show nodes
      if (!nodesShown && elapsed >= c.nodeShowDelay) {
        nodesShown = true;
        setState(prev => ({ ...prev, showNodes: true }));
      }

      // Show energy line
      if (!energyShown && elapsed >= c.energyShowDelay) {
        energyShown = true;
        setState(prev => ({ ...prev, showEnergy: true }));
      }

      // End burst phase
      if (elapsed >= c.burstDuration) {
        setState(prev => prev.phase === 'activating' ? { ...prev, phase: 'running' } : prev);
      }

      // Activate nodes sequentially
      const nodeStartTime = c.startDelay + c.burstDuration;
      const currentNodeIndex = Math.floor((elapsed - nodeStartTime) / c.nodeInterval);

      if (currentNodeIndex > lastActivatedIndex && currentNodeIndex < path.length && elapsed >= nodeStartTime) {
        lastActivatedIndex = currentNodeIndex;
        const nodeId = path[currentNodeIndex];
        const node = getNode(camp.nodes, nodeId);

        setState(prev => {
          const newActive = new Set(prev.activeNodeIds);
          newActive.add(nodeId);
          return {
            ...prev,
            activeNodeIds: newActive,
            currentPreviewNode: node?.preview ? node : prev.currentPreviewNode,
          };
        });

        if (node && onAutoScrollRef.current) {
          onAutoScrollRef.current(node);
        }
      }

      // Completion
      if (!completeFired && elapsed >= totalPathDuration + 400) {
        completeFired = true;
        setState(prev => ({
          ...prev,
          phase: 'complete',
          currentPreviewNode: null,
        }));
      }

      // Loop restart
      if (elapsed >= totalPathDuration + 400 + c.loopDelay) {
        startAnimation();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [stopAnimation]);

  // Restart on campaign change
  useEffect(() => {
    startAnimation();
    return stopAnimation;
  }, [campaign.code, startAnimation, stopAnimation]);

  return state;
}
