// FUNÇÃO ZOOM - abre modal com imagem ampliada
        function abrirZoom(src, legenda) {
            const modal = document.getElementById('modalZoom');
            const img = document.getElementById('imagemZoom');
            const legendaEl = document.getElementById('legendaZoom');
            
            img.src = src;
            legendaEl.textContent = legenda;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        function fecharModal(e) {
            if(e) e.stopPropagation();
            const modal = document.getElementById('modalZoom');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        document.getElementById('modalZoom').addEventListener('click', function(e) {
            if(e.target === this) {
                fecharModal();
            }
        });

        document.addEventListener('keydown', function(e) {
            if(e.key === 'Escape') {
                fecharModal();
            }
        });

        document.addEventListener("DOMContentLoaded", function() {
            const btns = document.querySelectorAll('.btn');
            btns.forEach(btn => {
                btn.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                btn.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });