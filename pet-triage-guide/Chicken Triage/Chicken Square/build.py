import os

def build_standalone():
    base_dir = '/Users/drboehmer/Documents/Antigravity/pet-triage-guide/Chicken Triage/Chicken Square'
    
    with open(os.path.join(base_dir, 'styles.css'), 'r') as f:
        css_content = f.read()
        
    with open(os.path.join(base_dir, 'data.js'), 'r') as f:
        data_js = f.read()
        
    with open(os.path.join(base_dir, 'app.js'), 'r') as f:
        app_js = f.read()
        
    with open(os.path.join(base_dir, 'index.html'), 'r') as f:
        html_content = f.read()
        
    # Replace external refs with inline blocks
    html_content = html_content.replace('<link rel="stylesheet" href="styles.css">', f'<style>\n{css_content}\n</style>')
    html_content = html_content.replace('<script src="data.js" defer></script>', f'<script>\n{data_js}\n</script>')
    html_content = html_content.replace('<script src="app.js" defer></script>', f'<script>\n{app_js}\n</script>')
    
    output_path = os.path.join(base_dir, 'chicken_square_standalone.html')
    with open(output_path, 'w') as f:
        f.write(html_content)
        
    print(f"Standalone file created at: {output_path}")

if __name__ == "__main__":
    build_standalone()
