      function addTodo() {
            const input = document.getElementById('todoInput');
            const text = input.value.trim();

            if (text === '') {
                alert('Please enter a task!');
                return;
            }

            const todoList = document.getElementById('todoList');
            
            const emptyState = todoList.querySelector('.empty-state');
            if (emptyState) {
                emptyState.remove();
            }

            const li = document.createElement('li');
            li.className = 'todo-item';
            li.innerHTML = `
                <input type="checkbox" onchange="updateStats()">
                <span class="todo-text">${text}</span>
                <button class="btn-delete" onclick="deleteTodo(this)">
                    <i class="bi bi-trash"></i>
                </button>
            `;

            todoList.appendChild(li);
            input.value = '';
            input.focus();
            updateStats();
        }

        function deleteTodo(button) {
            button.closest('.todo-item').remove();
            updateStats();

            // Show empty state if no todos
            const todoList = document.getElementById('todoList');
            if (todoList.children.length === 0) {
                todoList.innerHTML = `
                    <div class="empty-state">
                        <i class="bi bi-inbox"></i>
                        <p>No tasks yet. Add one to get started!</p>
                    </div>
                `;
            }
        }

        function updateStats() {
            const todoList = document.getElementById('todoList');
            const items = todoList.querySelectorAll('.todo-item');
            const completed = todoList.querySelectorAll('.todo-item input[type="checkbox"]:checked').length;
            const total = items.length;
            const pending = total - completed;

            document.getElementById('totalCount').textContent = total;
            document.getElementById('completedCount').textContent = completed;
            document.getElementById('pendingCount').textContent = pending;
        }