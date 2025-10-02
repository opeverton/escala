// DOM elements
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const expandAllBtn = document.getElementById('expandAll');
const collapseAllBtn = document.getElementById('collapseAll');
const scheduleCards = document.querySelectorAll('.schedule-card');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    initializeControls();
    highlightCurrentDay();
    initializeAnimations();
});

// Search functionality
function initializeSearch() {
    searchInput.addEventListener('input', handleSearch);
    clearSearch.addEventListener('click', clearSearchInput);
    
    // Show/hide clear button based on input
    searchInput.addEventListener('input', function() {
        clearSearch.style.display = this.value ? 'flex' : 'none';
    });
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    scheduleCards.forEach(card => {
        const professionalName = card.getAttribute('data-name').toLowerCase();
        const isMatch = professionalName.includes(searchTerm);
        
        if (isMatch) {
            card.classList.remove('hidden');
            // Add highlight animation
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = 'slideDown 0.3s ease';
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Show message if no results found
    showNoResultsMessage();
}

function clearSearchInput() {
    searchInput.value = '';
    clearSearch.style.display = 'none';
    
    // Show all cards
    scheduleCards.forEach(card => {
        card.classList.remove('hidden');
    });
    
    // Remove no results message
    removeNoResultsMessage();
    
    // Focus back to search input
    searchInput.focus();
}

function showNoResultsMessage() {
    const visibleCards = Array.from(scheduleCards).filter(card => !card.classList.contains('hidden'));
    
    if (visibleCards.length === 0 && searchInput.value.trim()) {
        if (!document.querySelector('.no-results')) {
            const message = document.createElement('div');
            message.className = 'no-results';
            message.innerHTML = `
                <div style="text-align: center; padding: 2rem; background: white; border-radius: 15px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);">
                    <h3 style="color: #6c757d; margin-bottom: 1rem;">Nenhum resultado encontrado</h3>
                    <p style="color: #6c757d;">Tente buscar por outro nome de profissional.</p>
                </div>
            `;
            document.querySelector('.schedules-container').appendChild(message);
        }
    } else {
        removeNoResultsMessage();
    }
}

function removeNoResultsMessage() {
    const noResultsMsg = document.querySelector('.no-results');
    if (noResultsMsg) {
        noResultsMsg.remove();
    }
}

// Control buttons functionality
function initializeControls() {
    expandAllBtn.addEventListener('click', expandAllSchedules);
    collapseAllBtn.addEventListener('click', collapseAllSchedules);
}

function expandAllSchedules() {
    scheduleCards.forEach(card => {
        if (!card.classList.contains('hidden')) {
            card.setAttribute('open', '');
        }
    });
    
    // Add visual feedback
    expandAllBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        expandAllBtn.style.transform = 'scale(1)';
    }, 150);
}

function collapseAllSchedules() {
    scheduleCards.forEach(card => {
        card.removeAttribute('open');
    });
    
    // Add visual feedback
    collapseAllBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        collapseAllBtn.style.transform = 'scale(1)';
    }, 150);
}

// Highlight current day
function highlightCurrentDay() {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1; // September = 9
    const currentYear = today.getFullYear();
    
    // Only highlight if we're in September 2025
    if (currentMonth === 9 && currentYear === 2025) {
        const dayElements = document.querySelectorAll(`[data-day="${currentDay}"]`);
        dayElements.forEach(element => {
            element.classList.add('current-day');
            
            // Add a subtle pulse animation
            element.style.animation = 'pulse 2s infinite';
        });
    }
}

// Add pulse animation for current day
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(78, 205, 196, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(78, 205, 196, 0); }
        100% { box-shadow: 0 0 0 0 rgba(78, 205, 196, 0); }
    }
`;
document.head.appendChild(style);

// Initialize animations and interactions
function initializeAnimations() {
    // Add stagger animation to schedule cards on load
    scheduleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Add click animation to table cells
    const tableCells = document.querySelectorAll('.schedule-table td:not(.empty)');
    tableCells.forEach(cell => {
        cell.addEventListener('click', function() {
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.marginLeft = '-10px';
            ripple.style.marginTop = '-10px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + F to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        if (searchInput.value) {
            clearSearchInput();
        }
    }
    
    // Ctrl/Cmd + E to expand all
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        expandAllSchedules();
    }
    
    // Ctrl/Cmd + R to collapse all
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        collapseAllSchedules();
    }
});

// Add tooltip functionality for shift details
function initializeTooltips() {
    const shiftCells = document.querySelectorAll('.schedule-table td:not(.empty):not(.folga)');
    
    shiftCells.forEach(cell => {
        cell.addEventListener('mouseenter', function(e) {
            const tooltip = createTooltip(this);
            document.body.appendChild(tooltip);
            positionTooltip(tooltip, e);
        });
        
        cell.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.custom-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
        
        cell.addEventListener('mousemove', function(e) {
            const tooltip = document.querySelector('.custom-tooltip');
            if (tooltip) {
                positionTooltip(tooltip, e);
            }
        });
    });
}

function createTooltip(cell) {
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    
    const dayNumber = cell.querySelector('.day-number').textContent;
    const shiftInfo = cell.querySelector('.shift-info').textContent;
    const location = cell.querySelector('.location')?.textContent || '';
    const shiftType = cell.className.split(' ').find(cls => 
        ['noturno', 'diurno', 'recepcionista', 'misto'].includes(cls)
    );
    
    let shiftTypeText = '';
    switch(shiftType) {
        case 'noturno': shiftTypeText = 'Plantão Noturno'; break;
        case 'diurno': shiftTypeText = 'Plantão Diurno'; break;
        case 'recepcionista': shiftTypeText = 'Recepcionista'; break;
        case 'misto': shiftTypeText = 'Plantão Misto'; break;
    }
    
    tooltip.innerHTML = `
        <div style="background: rgba(0, 0, 0, 0.9); color: white; padding: 0.75rem; border-radius: 8px; font-size: 0.85rem; max-width: 200px; z-index: 1000; position: absolute; pointer-events: none; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);">
            <div style="font-weight: 600; margin-bottom: 0.5rem;">Dia ${dayNumber}</div>
            <div style="margin-bottom: 0.3rem;">${shiftTypeText}</div>
            <div style="margin-bottom: 0.3rem;">${shiftInfo}</div>
            ${location ? `<div style="font-style: italic; opacity: 0.8;">${location}</div>` : ''}
        </div>
    `;
    
    return tooltip;
}

function positionTooltip(tooltip, e) {
    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    let left = e.pageX + 10;
    let top = e.pageY - tooltipRect.height - 10;
    
    // Adjust if tooltip goes off screen
    if (left + tooltipRect.width > viewportWidth) {
        left = e.pageX - tooltipRect.width - 10;
    }
    
    if (top < 0) {
        top = e.pageY + 10;
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

// Initialize tooltips after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeTooltips, 500); // Delay to ensure all elements are rendered
});

// Add smooth scrolling for better UX
function addSmoothScrolling() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Performance optimization: Debounce search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Replace the direct event listener with debounced version
searchInput.removeEventListener('input', handleSearch);
searchInput.addEventListener('input', debounce(handleSearch, 300));

// Add loading state for better perceived performance
function showLoadingState() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255, 255, 255, 0.9); display: flex; justify-content: center; align-items: center; z-index: 9999;">
            <div style="text-align: center;">
                <div style="width: 50px; height: 50px; border: 3px solid #f3f3f3; border-top: 3px solid #667eea; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
                <p style="color: #667eea; font-weight: 500;">Carregando escalas...</p>
            </div>
        </div>
    `;
    
    const spinStyle = document.createElement('style');
    spinStyle.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinStyle);
    
    document.body.appendChild(loadingOverlay);
    
    // Remove loading overlay after content is loaded
    setTimeout(() => {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        }
    }, 1000);
}

// Show loading state on page load
document.addEventListener('DOMContentLoaded', showLoadingState);

// Add accessibility improvements
function improveAccessibility() {
    // Add ARIA labels
    searchInput.setAttribute('aria-label', 'Buscar profissional por nome');
    expandAllBtn.setAttribute('aria-label', 'Expandir todas as escalas');
    collapseAllBtn.setAttribute('aria-label', 'Recolher todas as escalas');
    
    // Add role attributes
    document.querySelector('.legend').setAttribute('role', 'region');
    document.querySelector('.legend').setAttribute('aria-label', 'Legenda dos tipos de plantão');
    
    // Add keyboard navigation for schedule cards
    scheduleCards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const isOpen = this.hasAttribute('open');
                if (isOpen) {
                    this.removeAttribute('open');
                    this.setAttribute('aria-expanded', 'false');
                } else {
                    this.setAttribute('open', '');
                    this.setAttribute('aria-expanded', 'true');
                }
            }
        });
        
        // Update aria-expanded when details element changes
        card.addEventListener('toggle', function() {
            this.setAttribute('aria-expanded', this.hasAttribute('open'));
        });
    });
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);

// Add print functionality
function addPrintFunctionality() {
    const printBtn = document.createElement('button');
    printBtn.textContent = 'Imprimir';
    printBtn.className = 'control-btn';
    printBtn.style.marginLeft = '0.5rem';
    printBtn.addEventListener('click', function() {
        // Expand all schedules before printing
        expandAllSchedules();
        setTimeout(() => {
            window.print();
        }, 300);
    });
    
    document.querySelector('.view-controls').appendChild(printBtn);
}

// Add print functionality after DOM is loaded
document.addEventListener('DOMContentLoaded', addPrintFunctionality);

// Add export functionality (basic CSV export)
function addExportFunctionality() {
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'Exportar CSV';
    exportBtn.className = 'control-btn';
    exportBtn.addEventListener('click', exportToCSV);
    
    document.querySelector('.view-controls').appendChild(exportBtn);
}

function exportToCSV() {
    let csvContent = 'Profissional,Dia,Tipo de Plantão,Horário,Local\n';
    
    scheduleCards.forEach(card => {
        const professionalName = card.querySelector('.professional-name').textContent;
        const cells = card.querySelectorAll('.schedule-table td:not(.empty)');
        
        cells.forEach(cell => {
            const day = cell.getAttribute('data-day');
            if (day) {
                const shiftInfo = cell.querySelector('.shift-info')?.textContent || '';
                const location = cell.querySelector('.location')?.textContent || '';
                const shiftType = cell.className.split(' ').find(cls => 
                    ['noturno', 'diurno', 'recepcionista', 'misto', 'folga'].includes(cls)
                );
                
                let shiftTypeText = '';
                switch(shiftType) {
                    case 'noturno': shiftTypeText = 'Noturno'; break;
                    case 'diurno': shiftTypeText = 'Diurno'; break;
                    case 'recepcionista': shiftTypeText = 'Recepcionista'; break;
                    case 'misto': shiftTypeText = 'Misto'; break;
                    case 'folga': shiftTypeText = 'Folga'; break;
                }
                
                csvContent += `"${professionalName}","${day}","${shiftTypeText}","${shiftInfo}","${location}"\n`;
            }
        });
    });
    
    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'escala_plantoes_setembro_2025.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Add export functionality after DOM is loaded
document.addEventListener('DOMContentLoaded', addExportFunctionality);

// Add theme toggle functionality
function addThemeToggle() {
    const themeBtn = document.createElement('button');
    themeBtn.textContent = '🌙';
    themeBtn.className = 'control-btn';
    themeBtn.title = 'Alternar tema escuro/claro';
    themeBtn.addEventListener('click', toggleTheme);
    
    document.querySelector('.view-controls').appendChild(themeBtn);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        enableDarkTheme();
        themeBtn.textContent = '☀️';
    }
}

function toggleTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    const themeBtn = document.querySelector('.view-controls button[title*="tema"]');
    
    if (isDark) {
        disableDarkTheme();
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        enableDarkTheme();
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}

function enableDarkTheme() {
    document.body.classList.add('dark-theme');
    
    // Add dark theme styles
    if (!document.getElementById('dark-theme-styles')) {
        const darkStyles = document.createElement('style');
        darkStyles.id = 'dark-theme-styles';
        darkStyles.textContent = `
            .dark-theme {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                color: #e0e0e0;
            }
            
            .dark-theme .header {
                background: linear-gradient(135deg, #0f3460 0%, #0e4b99 100%);
            }
            
            .dark-theme .legend,
            .dark-theme .schedule-card {
                background: #2d3748;
                border: 1px solid #4a5568;
            }
            
            .dark-theme .schedule-summary {
                background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
            }
            
            .dark-theme .schedule-summary:hover {
                background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
            }
            
            .dark-theme .professional-name {
                color: #e0e0e0;
            }
            
            .dark-theme .schedule-table th {
                background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
            }
            
            .dark-theme .schedule-table td {
                border-color: #4a5568;
            }
            
            .dark-theme .empty {
                background: #1a202c;
                color: #718096;
            }
            
            .dark-theme .footer {
                background: #1a202c;
            }
        `;
        document.head.appendChild(darkStyles);
    }
}

function disableDarkTheme() {
    document.body.classList.remove('dark-theme');
}

// Add theme toggle after DOM is loaded
document.addEventListener('DOMContentLoaded', addThemeToggle);

console.log('🎉 Sistema de Escalas de Plantões carregado com sucesso!');
console.log('💡 Dicas:');
console.log('   • Use Ctrl/Cmd + F para buscar rapidamente');
console.log('   • Use Ctrl/Cmd + E para expandir todas as escalas');
console.log('   • Use Ctrl/Cmd + R para recolher todas as escalas');
console.log('   • Clique nas células para ver efeitos visuais');
console.log('   • Use o botão de tema para alternar entre claro/escuro');
