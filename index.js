let notifiactions = document.querySelector('.notifications');
let success = document.getElementById('success');
let error = document.getElementById('error');
let warning = document.getElementById('warning');
let info = document.getElementById('info');

function creatToast(type, icon, title, text){
    let newToast = document.createElement("div");
    newToast.innerHTML =` 
    <div class="toast ${type}">
            <i class="${icon}"></i>
            <div class="content">
                <div class="title">${title}</div> 
                <span>${text}</span>
            </div>
            <i class="fa-solid fa-xmark"></i>
        </div>`;
        notifiactions.appendChild(newToast);
        newToast.timeout = setTimeout(
            ()=>newToast.remove(),5000
        ); 
}

success.onclick = function(){
    let type = 'success';
    let icon = 'fa-solid fa-circle-check';
    let title = 'success';
    let text = 'this is success Toast';
    creatToast(type, icon, title, text);
}
error.onclick = function(){
    let type = 'error';
    let icon = 'fa-solid fa-circle-exclamation';
    let title = 'Error';
    let text = 'this is Error Toast';
    creatToast(type, icon, title, text);
}
warning.onclick = function(){
    let type = 'warning';
    let icon = 'fa-solid fa-triangle-exclamation';
    let title = 'warning';
    let text = 'this i warning Toast';
    creatToast(type, icon, title, text);
}
info.onclick = function(){
    let type = 'info';
    let icon = 'fa-solid fa-circle-info';
    let title = 'info';
    let text = 'this i info Toast';
    creatToast(type, icon, title, text);
}
