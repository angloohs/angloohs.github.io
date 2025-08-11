const app = () => {
    const home_tab = document.querySelector('.home');
    const about_tab = document.querySelector('.about');
    const services_tab = document.querySelector('.services');
    const contact_tab = document.querySelector('.contact');


    home_tab.addEventListener('click',load_home);
    about_tab.addEventListener('click',load_about);
    services_tab.addEventListener('click',load_services);
    contact_tab.addEventListener('click',load_contact);
    
};




const load_home = () => {
    const home_content = document.querySelector('main');
    if (!home_content) {
        console.error('Main content element not found');
        return;
    }
    fetch('./home.html')
        .then(response => response.text())
        .then(html => {
            home_content.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading home content:', error)
        });
    const [home_tab,about_tab,services_tab,contact_tab] = document.querySelectorAll('.home,.about,.services,.contact');
    home_tab.classList.add('active');
    [about_tab,services_tab,contact_tab].forEach(tab => {
        tab.classList.remove('active');
    });
}









const load_about = () => {
    const about_content = document.querySelector('main');
    if (!about_content) {
        console.error('Main content element not found');
        return;
    }
    fetch('./about.html')
        .then(response => response.text())
        .then(html => {
            about_content.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading about content:', error)
        });
    const [home_tab,about_tab,services_tab,contact_tab] = document.querySelectorAll('.home,.about,.services,.contact');
    about_tab.classList.add('active');
    [home_tab,services_tab,contact_tab].forEach(tab => {
        tab.classList.remove('active');
    });
}



const load_services = () => {
    const services_content = document.querySelector('main');
    if (!services_content) {
        console.error('Main content element not found');
        return;
    }
    fetch('./services.html')
        .then(response => response.text())
        .then(html => {
            services_content.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading services content:', error)
        });
    const [home_tab,about_tab,services_tab,contact_tab] = document.querySelectorAll('.home,.about,.services,.contact');
    services_tab.classList.add('active');
    [home_tab,about_tab,contact_tab].forEach(tab => {
        tab.classList.remove('active');
    });
}




const load_contact = () => {
    const contact_content = document.querySelector('main');
    if (!contact_content) {
        console.error('Main content element not found');
        return;
    }
    fetch('./contact.html')
        .then(response => response.text())
        .then(html => {
            contact_content.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading contact content:', error)
        });
    const [home_tab,about_tab,services_tab,contact_tab] = document.querySelectorAll('.home,.about,.services,.contact');
    contact_tab.classList.add('active');
    [home_tab,about_tab,services_tab].forEach(tab => {
        tab.classList.remove('active');
    });
}





// Ensure the app runs after the DOM is fully loaded
window.addEventListener('DOMContentLoaded', app);
window.addEventListener('load', setTimeout(() => {
    load_home();
}, 1));