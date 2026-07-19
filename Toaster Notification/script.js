function createToaster(config){
    return function(notification){
        let div = document.querySelector("div");
        div.className = `fixed ${config.theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-black"} px-6 py-3 rounded shadow-lg pointer-events-none ${config.positionX ==="right" ? "right-10" : "left-10"} ${config.positionY ==="bottom" ? "bottom-10" : "top-10"}`;

        div.textContent = notification;
        document.body.appendChild(div);

        setTimeout(() => {
            document.body.removeChild(div);
        }, config.duration * 3000)
    }
}

let toaster = createToaster({
    positionX: "right",
    positionY: "top",
    duration: 3,
    theme: "light"
})
toaster("This is a notification !");

setTimeout(() => {
            toaster("Arti accepted your request!");
        },5000)