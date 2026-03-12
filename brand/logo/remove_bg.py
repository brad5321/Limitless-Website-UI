import sys
from PIL import Image

def extract_glow(input_path, output_path):
    print(f"Opening: {input_path}")
    img = Image.open(input_path).convert("RGB")
    
    mask = img.convert("L")
    mask_data = mask.getdata()
    
    new_mask_data = []
    threshold = 10 
    
    for item in mask_data:
        if item <= threshold: 
            new_mask_data.append(0)
        else:
            val = int(min(255, (item - threshold) * (255.0 / (255 - threshold))))
            new_mask_data.append(val)
            
    img_data = img.getdata()
    new_img_data = []
    
    for i, item in enumerate(img_data):
        r, g, b = item
        a = new_mask_data[i]
        
        if a == 0:
            new_img_data.append((0, 0, 0, 0))
        else:
            new_r = min(255, int(r * 255 / a))
            new_g = min(255, int(g * 255 / a))
            new_b = min(255, int(b * 255 / a))
            new_img_data.append((new_r, new_g, new_b, a))

    img_out = Image.new("RGBA", img.size)
    img_out.putdata(new_img_data)
    img_out.save(output_path, "PNG")
    print(f"Saved transparent logo to: {output_path}")

if __name__ == "__main__":
    extract_glow(sys.argv[1], sys.argv[2])
