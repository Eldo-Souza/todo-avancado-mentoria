// Theme Switching Logic
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.querySelector('.theme-toggle-btn i');
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme icon
    if (newTheme === 'dark') {
        themeBtn.className = 'fa-solid fa-sun';
    } else {
        themeBtn.className = 'fa-solid fa-moon';
    }
    
    // Dynamically update Mermaid diagram themes
    if (window.mermaid) {
        const mermaidTheme = newTheme === 'dark' ? 'dark' : 'default';
        window.mermaid.initialize({ 
            theme: mermaidTheme,
            securityLevel: 'loose',
            flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' }
        });
        // Force mermaid re-render (since the diagrams are already SVG rendered, 
        // we can trigger re-processing or reload the page for a clean render, 
        // but for a smooth transition we just let new renders use the theme).
    }
}

// Initialize theme from storage
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;
    const themeBtn = document.querySelector('.theme-toggle-btn i');
    
    body.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
        themeBtn.className = 'fa-solid fa-sun';
    } else {
        themeBtn.className = 'fa-solid fa-moon';
    }
    
    // Load checklist checkbox states
    loadChecklistStates();
});

// Copy Code to Clipboard
function copyCode(button) {
    const pre = button.previousElementSibling;
    const code = pre.querySelector('code');
    const textToCopy = code.innerText;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        button.classList.add('copied');
        button.innerHTML = '<i class="fa-solid fa-check"></i> Copiado!';
        
        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// Checklist toggle logic with local storage persistence
function toggleTask(checkbox) {
    const listItem = checkbox.closest('li');
    const span = listItem.querySelector('span');
    const taskId = makeTaskKey(span.innerText);
    
    if (checkbox.checked) {
        listItem.classList.add('completed');
        localStorage.setItem(taskId, 'completed');
    } else {
        listItem.classList.remove('completed');
        localStorage.removeItem(taskId);
    }
}

function makeTaskKey(taskText) {
    // Generate a unique key for storage
    return 'todo_mentoria_task_' + taskText.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
}

function loadChecklistStates() {
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        const listItem = checkbox.closest('li');
        const span = listItem.querySelector('span');
        const taskId = makeTaskKey(span.innerText);
        
        if (localStorage.getItem(taskId) === 'completed') {
            checkbox.checked = true;
            listItem.classList.add('completed');
        }
    });
}

// Mobile Sidebar Toggles
function toggleSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    sidebar.classList.toggle('open');
}

function closeSidebarOnMobile() {
    const sidebar = document.getElementById('app-sidebar');
    if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
    }
}

// Sidebar search filter
function searchContent(query) {
    const queryClean = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const partItems = document.querySelectorAll('.sidebar-nav .part-item');
    
    if (!queryClean) {
        // Restore default display
        navLinks.forEach(link => {
            link.style.display = 'block';
        });
        partItems.forEach(item => {
            item.style.display = 'block';
            item.classList.remove('collapsed');
        });
        return;
    }
    
    partItems.forEach(part => {
        let hasVisibleSubItem = false;
        const subLinks = part.querySelectorAll('.sub-nav .nav-link');
        
        subLinks.forEach(link => {
            const linkText = link.innerText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (linkText.includes(queryClean)) {
                link.style.display = 'block';
                hasVisibleSubItem = true;
            } else {
                link.style.display = 'none';
            }
        });
        
        if (hasVisibleSubItem) {
            part.style.display = 'block';
            part.classList.remove('collapsed'); // Expand to show matching items
        } else {
            part.style.display = 'none';
        }
    });
}

// Collapsible Sidebar Navigation sections (Toggles Parts dropdown list)
function toggleNavGroup(element) {
    const partItem = element.closest('.part-item');
    partItem.classList.toggle('collapsed');
}

// Scrollspy Logic - Highlight active link in sidebar as user scrolls the content
const sections = document.querySelectorAll('h2[id], h1.part-title[id], h3[id]');
const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');

window.addEventListener('scroll', () => {
    let currentId = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Trigger highlight when scroll position passes 120px above header
        if (pageYOffset >= (sectionTop - 120)) {
            currentId = section.getAttribute('id');
        }
    });
    
    if (currentId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
                
                // Keep active element inside sidebar visible in scroll view
                const sidebarNav = document.querySelector('.sidebar-nav');
                const linkRect = link.getBoundingClientRect();
                const navRect = sidebarNav.getBoundingClientRect();
                if (linkRect.bottom > navRect.bottom || linkRect.top < navRect.top) {
                    link.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        });
    }
    
    // Update scroll progress bar on top
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progress-bar').style.width = scrolled + '%';
});
