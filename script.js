document.addEventListener("DOMContentLoaded", () => {
    // --- CONFIGURAÇÃO: COLOQUE SEU NÚMERO ABAIXO (55 + DDD + Número) ---
    const MEU_WHATSAPP = "5511943310520"; 

    // 1. Efeito Typewriter
    const title = document.getElementById("typewriter");
    const phrases = ["Otimizando processos complexos.", "Arquitetura de alta performance.", "Segurança de dados máxima."];
    let pIdx = 0, cIdx = 0, isDeleting = false;

    function type() {
        const current = phrases[pIdx];
        title.textContent = isDeleting ? current.substring(0, cIdx - 1) : current.substring(0, cIdx + 1);
        cIdx = isDeleting ? cIdx - 1 : cIdx + 1;
        let speed = isDeleting ? 30 : 80;
        if (!isDeleting && cIdx === current.length) { isDeleting = true; speed = 2500; }
        else if (isDeleting && cIdx === 0) { isDeleting = false; pIdx = (pIdx + 1) % phrases.length; speed = 500; }
        setTimeout(type, speed);
    }
    type();

    // 2. Status do Sistema
    setInterval(() => {
        document.getElementById("cpu-val").textContent = `${Math.floor(Math.random() * 10 + 5)}%`;
        document.getElementById("mem-val").textContent = `${(Math.random() * 1.5 + 1.2).toFixed(1)}GB`;
    }, 3000);

    // 3. Lógica do Envio Duplo (E-mail + WhatsApp)
    const form = document.getElementById("dual-form");
    const status = document.getElementById("form-status");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = document.getElementById("btn-submit");
        
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const whats = document.getElementById("whatsapp_input").value;
        const msg = document.getElementById("mensagem").value;

        btn.disabled = true;
        btn.textContent = "TRANSMITINDO_DADOS...";

        // DISPARO 1: WhatsApp (Abre nova aba)
        const textoWhatsapp = encodeURIComponent(
            `*SISTEMA Presença_WEB - NOVA MISSÃO*\n\n` +
            `*Identificação:* ${nome}\n` +
            `*E-mail:* ${email}\n` +
            `*WhatsApp:* ${whats}\n` +
            `*Demanda:* ${msg}`
        );
        window.open(`https://api.whatsapp.com/send?phone=${MEU_WHATSAPP}&text=${textoWhatsapp}`, "_blank");

        // DISPARO 2: E-mail (Via Formspree em background)
        const data = new FormData(form);
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                status.innerHTML = `<p style="color:var(--neon-green); margin-top:20px;">> TRANSMISSÃO CONCLUÍDA: WHATSAPP ABERTO E E-MAIL DE BACKUP ENVIADO.</p>`;
                form.reset();
                btn.textContent = "ENVIO_CONCLUÍDO";
            } else { throw new Error(); }
        } catch (err) {
            status.innerHTML = `<p style="color:#ff4444; margin-top:20px;">> ERRO: WHATSAPP DISPARADO, MAS FALHA NO BACKUP DE E-MAIL.</p>`;
            btn.disabled = false;
            btn.textContent = "RE-TENTAR_ENVIO";
        }
    });
});