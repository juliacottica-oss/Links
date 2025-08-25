    const links = [
    {
        url: "https://instagram.com/",
        label: "Instagram",
        caption: "Meu Instagram",
    },
    {
        url: "https://wa.me/5551992978696",
        label: "WhatsApp",
        caption: "Meu Whats",
    },
    {
        url: "https://www.youtube.com/",
        label: "YouTube",
        caption: "Meu canal",
    },
    {
        url: "https://www.linkedin.com/",
        label: "LinkedIn",
        caption: "Perfil profissional",
        icon: "img/icons/linkedin.svg"
    },
    {
        url: "https://www.facebook.com/",
        label: "Facebook",
        caption: "Me acompanhe no Facebook",
    }
];

const pegarLink = document.getElementById("container");

links.forEach(link => {
    const contato = document.createElement("a");
    contato.href = link.url;
    contato.setAttribute("aria-label", link.label);
    
    contato.innerHTML = `
        <span class="caption">${link.caption}</span>
    `;

    pegarLink.appendChild(contato);
});