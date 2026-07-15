/**
 * Lógica da Página de Pagamento - TechBuild Store
 */

// Função para carregar o valor (definida fora para ser acessível)
function loadSummary() {
    const total = localStorage.getItem('tb_cart_total');
    const finalTotalEl = document.getElementById('finalTotal');
    
    console.log("Tentando carregar o total...", total); // Para você ver no F12
    
    if (finalTotalEl) {
        if (total && total !== "R$ 0,00") {
            finalTotalEl.textContent = total;
        } else {
            // Se não achar o valor, tenta pegar o contador de itens e dar um valor estimado
            const count = localStorage.getItem('tb_cart') || '0';
            if (count !== '0') {
                finalTotalEl.textContent = "Calculando...";
                // Pequeno delay para esperar o sistema sincronizar
                setTimeout(loadSummary, 500);
            }
        }
    }
}

// Executa assim que o script carregar
loadSummary();

// E executa de novo quando a página estiver 100% pronta
window.onload = loadSummary;

// --- BUSCA DE CEP ---
document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('blur', function() {
            const cep = this.value.replace(/\D/g, '');
            if (cep.length === 8) {
                fetch(`https://viacep.com.br/ws/${cep}/json/` )
                    .then(res => res.json())
                    .then(data => {
                        if (!data.erro) {
                            document.getElementById('rua').value = data.logradouro;
                            document.getElementById('bairro').value = data.bairro;
                            document.getElementById('cidade').value = data.localidade;
                            document.getElementById('uf').value = data.uf;
                            document.getElementById('numero').focus();
                        }
                    });
            }
        });
    }
});

// --- TROCA DE PAGAMENTO ---
window.setPayment = function(type) {
    document.querySelectorAll('.pay-opt').forEach(opt => opt.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    document.getElementById('cardFields').style.display = type === 'card' ? 'grid' : 'none';
    document.getElementById('pixFields').style.display = type === 'pix' ? 'block' : 'none';
    document.getElementById('boletoFields').style.display = type === 'boleto' ? 'block' : 'none';
};

// --- FINALIZAR PEDIDO ---
window.finishOrder = function() {
    const btn = document.getElementById('btnFinish');
    btn.textContent = "Processando...";
    btn.disabled = true;
    
    setTimeout(() => {
        localStorage.setItem('tb_cart', '0'); 
        localStorage.removeItem('tb_cart_total');
        document.getElementById('successModal').style.display = 'flex';
    }, 2500);
};
