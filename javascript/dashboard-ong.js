document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard da ONG carregado!');

    const createRequestButton = document.querySelector('.create-request-button');
    const viewAllButtons = document.querySelectorAll('.view-all-button');
    const actionButtons = document.querySelectorAll('.action-button');
    const navItems = document.querySelectorAll('.nav-item');
    const logoutButton = document.querySelector('.logout-button');

    if (createRequestButton) {
        createRequestButton.addEventListener('click', function() {
            alert('Funcionalidade de criar pedido - Em demonstração');
        });
    }

    viewAllButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.closest('section').classList[0];
            alert(`Navegando para ${section} - Página em demonstração`);
        });
    });

    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.classList[1];
            const row = this.closest('tr');
            const requestName = row.querySelector('strong').textContent;
            
            switch(action) {
                case 'edit':
                    alert(`Editando: ${requestName}`);
                    break;
                case 'view':
                    alert(`Visualizando: ${requestName}`);
                    break;
                case 'promote':
                    alert(`Promovendo: ${requestName}`);
                    break;
                case 'archive':
                    if (confirm(`Arquivar "${requestName}"?`)) {
                        row.style.opacity = '0.5';
                        setTimeout(() => {
                            alert(`"${requestName}" arquivado!`);
                        }, 500);
                    }
                    break;
            }
        });
    });

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            const pageName = this.querySelector('span').textContent;
            console.log(`Navegando para: ${pageName}`);
        });
    });

    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Deseja sair do painel?')) {
                alert('Redirecionando para página inicial...');
                window.location.href = this.getAttribute('href');
            }
        });
    }

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    function showLoading(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 1500);
    }

    const mainButtons = [createRequestButton, ...viewAllButtons, ...actionButtons];
    mainButtons.forEach(button => {
        if (button) {
            button.addEventListener('click', function() {
                showLoading(this);
            });
        }
    });

    console.log('Dashboard da ONG inicializado!');
});