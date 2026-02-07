class TaskOrganizer {
    constructor() {
        this.lists = [];
        this.currentListId = null;
        this.currentCardId = null;
        this.draggedElement = null;
        
        this.init();
    }

    init() {
        this.loadFromLocalStorage();
        this.setupEventListeners();
        this.render();
        this.showEmptyStateIfNeeded();
    }

    setupEventListeners() {
        // Add List button
        document.getElementById('addListBtn').addEventListener('click', () => {
            this.showAddListModal();
        });

        // Add Card button (delegated)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-card-btn')) {
                const listId = e.target.closest('.list').dataset.listId;
                this.showAddCardModal(listId);
            }
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.hideModal(modal);
            });
        });

        // Modal cancel buttons
        document.getElementById('cancelListBtn').addEventListener('click', () => {
            this.hideModal(document.getElementById('addListModal'));
        });

        document.getElementById('cancelCardBtn').addEventListener('click', () => {
            this.hideModal(document.getElementById('addCardModal'));
        });

        // Create buttons
        document.getElementById('createListBtn').addEventListener('click', () => {
            this.createList();
        });

        document.getElementById('createCardBtn').addEventListener('click', () => {
            this.createCard();
        });

        // Enter key in modals
        document.getElementById('listTitleInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.createList();
        });

        document.getElementById('cardTitleInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.createCard();
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideModal(e.target);
            }
        });

        // Drag and drop events
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        // Prevent default drag behaviors
        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => e.preventDefault());

        // Delegated event listeners for cards and lists
        document.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('card')) {
                this.handleDragStart(e);
            }
        });

        document.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('card')) {
                this.handleDragEnd(e);
            }
        });

        document.addEventListener('dragover', (e) => {
            if (e.target.classList.contains('list') || e.target.classList.contains('cards-container')) {
                this.handleDragOver(e);
            }
        });

        document.addEventListener('drop', (e) => {
            if (e.target.classList.contains('list') || e.target.classList.contains('cards-container')) {
                this.handleDrop(e);
            }
        });

        document.addEventListener('dragenter', (e) => {
            if (e.target.classList.contains('list') || e.target.classList.contains('cards-container')) {
                this.handleDragEnter(e);
            }
        });

        document.addEventListener('dragleave', (e) => {
            if (e.target.classList.contains('list') || e.target.classList.contains('cards-container')) {
                this.handleDragLeave(e);
            }
        });
    }

    handleDragStart(e) {
        this.draggedElement = e.target;
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.outerHTML);
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
        this.draggedElement = null;
        this.removeDragOverClasses();
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    handleDragEnter(e) {
        e.preventDefault();
        const target = e.target.classList.contains('list') ? e.target : e.target.closest('.list');
        if (target) {
            target.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        const target = e.target.classList.contains('list') ? e.target : e.target.closest('.list');
        if (target && !target.contains(e.relatedTarget)) {
            target.classList.remove('drag-over');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        const target = e.target.classList.contains('list') ? e.target : e.target.closest('.list');
        
        if (target && this.draggedElement) {
            const targetListId = target.dataset.listId;
            const draggedCardId = this.draggedElement.dataset.cardId;
            
            this.moveCard(draggedCardId, targetListId);
        }
        
        this.removeDragOverClasses();
    }

    removeDragOverClasses() {
        document.querySelectorAll('.drag-over').forEach(element => {
            element.classList.remove('drag-over');
        });
    }

    moveCard(cardId, targetListId) {
        const card = this.findCard(cardId);
        if (!card) return;

        // Remove card from current list
        const currentList = this.lists.find(list => 
            list.cards.some(c => c.id === cardId)
        );
        if (currentList) {
            currentList.cards = currentList.cards.filter(c => c.id !== cardId);
        }

        // Add card to target list
        const targetList = this.lists.find(list => list.id === targetListId);
        if (targetList) {
            targetList.cards.push(card);
        }

        this.saveToLocalStorage();
        this.render();
    }

    findCard(cardId) {
        for (const list of this.lists) {
            const card = list.cards.find(c => c.id === cardId);
            if (card) return card;
        }
        return null;
    }

    showAddListModal() {
        const modal = document.getElementById('addListModal');
        const input = document.getElementById('listTitleInput');
        
        modal.style.display = 'block';
        input.value = '';
        input.focus();
    }

    showAddCardModal(listId) {
        this.currentListId = listId;
        const modal = document.getElementById('addCardModal');
        const titleInput = document.getElementById('cardTitleInput');
        const descInput = document.getElementById('cardDescriptionInput');
        
        modal.style.display = 'block';
        titleInput.value = '';
        descInput.value = '';
        titleInput.focus();
    }

    hideModal(modal) {
        modal.style.display = 'none';
        this.currentListId = null;
        this.currentCardId = null;
    }

    createList() {
        const titleInput = document.getElementById('listTitleInput');
        const title = titleInput.value.trim();
        
        if (!title) return;

        const newList = {
            id: this.generateId(),
            title: title,
            cards: []
        };

        this.lists.push(newList);
        this.saveToLocalStorage();
        this.render();
        this.hideModal(document.getElementById('addListModal'));
        this.showEmptyStateIfNeeded();
    }

    createCard() {
        const titleInput = document.getElementById('cardTitleInput');
        const descInput = document.getElementById('cardDescriptionInput');
        const title = titleInput.value.trim();
        
        if (!title || !this.currentListId) return;

        const newCard = {
            id: this.generateId(),
            title: title,
            description: descInput.value.trim()
        };

        const list = this.lists.find(l => l.id === this.currentListId);
        if (list) {
            list.cards.push(newCard);
            this.saveToLocalStorage();
            this.render();
            this.hideModal(document.getElementById('addCardModal'));
        }
    }

    deleteList(listId) {
        this.lists = this.lists.filter(list => list.id !== listId);
        this.saveToLocalStorage();
        this.render();
        this.showEmptyStateIfNeeded();
    }

    deleteCard(cardId) {
        for (const list of this.lists) {
            list.cards = list.cards.filter(card => card.id !== cardId);
        }
        this.saveToLocalStorage();
        this.render();
    }

    editListTitle(listId, newTitle) {
        const list = this.lists.find(l => l.id === listId);
        if (list && newTitle.trim()) {
            list.title = newTitle.trim();
            this.saveToLocalStorage();
            this.render();
        }
    }

    editCard(cardId, newTitle, newDescription) {
        const card = this.findCard(cardId);
        if (card && newTitle.trim()) {
            card.title = newTitle.trim();
            card.description = newDescription.trim();
            this.saveToLocalStorage();
            this.render();
        }
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    render() {
        const container = document.getElementById('listsContainer');
        
        if (this.lists.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3><i class="fas fa-clipboard-list"></i> No Lists Yet</h3>
                    <p>Create your first list to get started organizing your tasks!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.lists.map(list => this.renderList(list)).join('');
        
        // Re-attach event listeners for dynamic elements
        this.attachListEventListeners();
    }

    renderList(list) {
        return `
            <div class="list" data-list-id="${list.id}">
                <div class="list-header">
                    <div class="list-title" contenteditable="true" data-list-id="${list.id}">${this.escapeHtml(list.title)}</div>
                    <div class="list-actions">
                        <button class="edit-list-btn" title="Edit list title">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-list-btn" title="Delete list">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="cards-container">
                    ${list.cards.map(card => this.renderCard(card)).join('')}
                </div>
                <button class="add-card-btn">
                    <i class="fas fa-plus"></i> Add Card
                </button>
            </div>
        `;
    }

    renderCard(card) {
        return `
            <div class="card" draggable="true" data-card-id="${card.id}">
                <div class="card-title" contenteditable="true" data-card-id="${card.id}">${this.escapeHtml(card.title)}</div>
                ${card.description ? `<div class="card-description">${this.escapeHtml(card.description)}</div>` : ''}
                <div class="card-actions">
                    <button class="edit-task-btn" title="Edit task">
                        <i class="fas fa-edit"></i>
                        <span>Edit</span>
                    </button>
                    <button class="delete-task-btn" title="Delete task">
                        <i class="fas fa-trash"></i>
                        <span>Delete</span>
                    </button>
                </button>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    attachListEventListeners() {
        // List title editing
        document.querySelectorAll('.list-title[contenteditable]').forEach(element => {
            element.addEventListener('blur', (e) => {
                const listId = e.target.dataset.listId;
                const newTitle = e.target.textContent;
                this.editListTitle(listId, newTitle);
            });

            element.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        });

        // Card title editing
        document.querySelectorAll('.card-title[contenteditable]').forEach(element => {
            element.addEventListener('blur', (e) => {
                const cardId = e.target.dataset.cardId;
                const newTitle = e.target.textContent;
                const card = this.findCard(cardId);
                if (card) {
                    this.editCard(cardId, newTitle, card.description);
                }
            });

            element.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        });

        // Delete list buttons
        document.querySelectorAll('.delete-list-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const listId = e.target.closest('.list').dataset.listId;
                if (confirm('Are you sure you want to delete this list and all its cards?')) {
                    this.deleteList(listId);
                }
            });
        });

        // Delete card buttons
        document.querySelectorAll('.delete-task-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const cardId = e.target.closest('.card').dataset.cardId;
                if (confirm('Are you sure you want to delete this task?')) {
                    this.deleteCard(cardId);
                }
            });
        });

        // Edit card buttons
        document.querySelectorAll('.edit-task-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.card');
                const cardId = card.dataset.cardId;
                const title = card.querySelector('.card-title').textContent;
                const description = card.querySelector('.card-description')?.textContent || '';
                
                this.showEditCardModal(cardId, title, description);
            });
        });
    }

    showEditCardModal(cardId, currentTitle, currentDescription) {
        this.currentCardId = cardId;
        const modal = document.getElementById('addCardModal');
        const titleInput = document.getElementById('cardTitleInput');
        const descInput = document.getElementById('cardDescriptionInput');
        const modalTitle = modal.querySelector('.modal-header h3');
        const createBtn = document.getElementById('createCardBtn');
        
        modalTitle.textContent = 'Edit Card';
        createBtn.textContent = 'Update Card';
        titleInput.value = currentTitle;
        descInput.value = currentDescription;
        
        modal.style.display = 'block';
        titleInput.focus();
    }

    showEmptyStateIfNeeded() {
        const container = document.getElementById('listsContainer');
        if (this.lists.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3><i class="fas fa-clipboard-list"></i> No Lists Yet</h3>
                    <p>Create your first list to get started organizing your tasks!</p>
                </div>
            `;
        }
    }

    saveToLocalStorage() {
        try {
            localStorage.setItem('taskOrganizerData', JSON.stringify(this.lists));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('taskOrganizerData');
            if (saved) {
                this.lists = JSON.parse(saved);
            }
        } catch (error) {
            console.error('Failed to load from localStorage:', error);
            this.lists = [];
        }
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TaskOrganizer();
});
