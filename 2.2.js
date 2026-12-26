  addListItem() {
    const input = document.getElementById('list-item');
    const text = input.value.trim();
    if (!text) return;
    
    const li = document.createElement('li');
    li.style.cssText = `
      background:linear-gradient(135deg,var(--fb-blue),#166fe5);
      color:white;padding:16px 20px;border-radius:12px;margin:8px 0;
      display:flex;justify-content:space-between;align-items:center;
      transform:translateX(-20px);transition:all .3s ease;
      box-shadow:0 4px 12px rgba(24,119,242,.3);
    `;
    li.innerHTML = `
      <span>${text}</span>
      <button onclick="this.parentElement.remove();dashboard.updateConsole('Item removed')" 
              style="background:#e53e3e;border:none;color:white;border-radius:8px;padding:4px 12px;font-size:14px;cursor:pointer">
        🗑️
      </button>
    `;
    
    li.onmouseover = () => li.style.transform = 'translateX(0)';
    li.onmouseout = () => li.style.transform = 'translateX(-20px)';
    
    document.getElementById('dynamic-list').appendChild(li);
    input.value = '';
    dashboard.updateConsole(`Added: "${text}" (${document.querySelectorAll('#dynamic-list li').length} items)`);
  },

  showImageSwitcher() {
    dashboard.updateTitle('🖼️ Image Gallery');
    document.getElementById('work-area').innerHTML = `
      <div style="max-width:600px;margin:0 auto;padding:60px;text-align:center">
        <div style="font-size:64px;margin-bottom:32px">🖼️</div>
        <h2>Image Switcher</h2>
        <img id="gallery-img" src="https://via.placeholder.com/400x300/1877f2/ffffff?text=Click+Buttons" 
             style="max-width:100%;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.2);transition:transform .3s">
        <div style="display:flex;gap:12px;justify-content:center;margin:40px 0;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="dashboard.switchImage('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400')">Nature</button>
          <button class="btn btn-primary" onclick="dashboard.switchImage('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400')">City</button>
          <button class="btn btn-primary" onclick="dashboard.switchImage('https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400')">Tech</button>
          <button class="btn" onclick="dashboard.switchImage('https://via.placeholder.com/400x300/1877f2/ffffff?text=GradePro')" style="background:var(--fb-blue)">Reset</button>
        </div>
      </div>`;
    dashboard.completeExercise('dom-7');
  },

  switchImage(src) {
    const img = document.getElementById('gallery-img');
    img.style.transform = 'scale(0.95)';
    setTimeout(() => {
      img.src = src;
      img.style.transform = 'scale(1)';
    }, 150);
    dashboard.updateConsole(`Image switched to: ${src.split('?')[0]}`);
  },

  showTodoList() {
    dashboard.updateTitle('✅ Todo List');
    document.getElementById('work-area').innerHTML = `
      <div style="max-width:500px;margin:0 auto;padding:60px">
        <div style="text-align:center;margin-bottom:40px">
          <div style="font-size:64px">✅</div>
          <h2>Interactive Todo List</h2>
        </div>
        <div style="display:flex;gap:12px;margin-bottom:24px">
          <input type="text" id="todo-input" class="grade-input" placeholder="Add a todo...">
          <button class="btn btn-primary" onclick="dashboard.addTodo()">Add</button>
        </div>
        <ul id="todo-list" style="list-style:none;padding:0;max-height:400px;overflow:auto">
        </ul>
        <div style="text-align:center;margin-top:24px;color:#65676b">
          <span id="todo-count">0 todos</span>
        </div>
      </div>`;
    dashboard.completeExercise('dom-8');
  },

  addTodo() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    if (!text) return;
    
    const li = document.createElement('li');
    li.style.cssText = `
      background:#f0f2f5;padding:16px 20px;border-radius:12px;margin-bottom:12px;
      display:flex;align-items:center;gap:12px;transition:all .3s;
    `;
    li.innerHTML = `
      <input type="checkbox" onchange="this.parentElement.classList.toggle('completed')">
      <span>${text}</span>
      <button onclick="this.parentElement.remove();dashboard.updateTodoCount()" 
              style="margin-left:auto;background:#e53e3e;border:none;color:white;border-radius:6px;padding:4px 8px;font-size:12px;cursor:pointer">
        🗑️
      </button>
    `;
    li.querySelector('span').style.cssText = 'flex:1;font-weight:500;';
    
    document.getElementById('todo-list').appendChild(li);
    input.value = '';
    dashboard.updateTodoCount();
    dashboard.updateConsole(`Todo added: "${text}"`);
  },

  updateTodoCount() {
    const count = document.querySelectorAll('#todo-list li').length;
    document.getElementById('todo-count').textContent = `${count} todo${count !== 1 ? 's' : ''}`;
  },

  // 🎯 Event handler
  clickEvent(type, event) {
    dashboard.showToast(`🎯 ${type} button clicked!`, 2000);
    console.log('Event:', event.type, 'Target:', event.target);
    dashboard.updateConsole(`${type} click event fired`);
  },

  // 🚀 Navigation
  navigate(module, lesson) {
    this.currentModule = module;
    if (this[`run${module}`] && this[`run${module}`][lesson]) {
      this[`run${module}`][lesson]();
    }
  }
};

// 🌟 Auto-init when DOM loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => dashboard.init());
} else {
  dashboard.init();
}