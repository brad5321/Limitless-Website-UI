package examples

import (
	"errors"
	"fmt"
)

// Basic error handling
func getUser(id string) (string, error) {
	if id == "" {
		return "", errors.New("empty id")
	}
	return "User", nil
}

// Custom error types
type ValidationError struct {
	Field   string
	Message string
}

func (e *ValidationError) Error() string {
	return fmt.Sprintf("validation failed for %s: %s", e.Field, e.Message)
}

// Error wrapping
func process() error {
	_, err := getUser("")
	if err != nil {
		return fmt.Errorf("process failed: %w", err)
	}
	return nil
}
