
class User {
    constructor(id, name, email, role = 'Team Member') {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.assignedTasks = [];
        this.createdAt = new Date();
    }

    
    getProfile() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            role: this.role,
            taskCount: this.assignedTasks.length
        };
    }

    
    addTask(taskId) {
        if (!this.assignedTasks.includes(taskId)) {
            this.assignedTasks.push(taskId);
        }
    }

    
    removeTask(taskId) {
        this.assignedTasks = this.assignedTasks.filter(id => id !== taskId);
    }

    getTaskCount() {
        return this.assignedTasks.length;
    }
}

class Task {
    constructor(id, name, description = '', priority = 'medium', assignedUserId = null, dueDate = null, status = 'todo') {
        this.id = id;
        this.name = name;
        this.description = description;
        this.priority = priority;
        this.assignedUserId = assignedUserId;
        this.dueDate = dueDate;
        this.status = status; 
        this.createdAt = new Date();
        this.updatedAt = new Date();
        this.subtasks = [];
        this.comments = [];
        this.attachments = [];
    }

    getFormattedDescription(maxLength = 100) {
        if (this.description.length > maxLength) {
            return this.description.substring(0, maxLength) + '...';
        }
        return this.description;
    }

    update(name, description, priority, assignedUserId, dueDate, status) {
        this.name = name;
        this.description = description;
        this.priority = priority;
        this.assignedUserId = assignedUserId;
        this.dueDate = dueDate;
        this.status = status;
        this.updatedAt = new Date();
    }

    markCompleted() {
        this.status = 'completed';
        this.updatedAt = new Date();
    }

    markInProgress() {
        this.status = 'in-progress';
        this.updatedAt = new Date();
    }

    resetToToDo() {
        this.status = 'todo';
        this.updatedAt = new Date();
    }

    isOverdue() {
        if (!this.dueDate || this.status === 'completed') return false;
        return new Date(this.dueDate) < new Date();
    }
}