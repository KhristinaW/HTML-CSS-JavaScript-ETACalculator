function calculateETA(){
    const distance = document.getElementById('distance').value
    const speed = document.getElementById('speed').value
    const results = document.getElementById('results')
    let html = ''

    if(distance > 0 && speed > 0){
        let hours = distance / speed;
        let minutes = hours * 60;

       let now =  new Date().getTime();

     let miliseconds =   minutes * 60 * 1000;
     let etamili = now + miliseconds;

     let eta = new Date(etamili);

     html += 
     `
    <div class = "results"> Travel Time: ${Math.round(minutes)} minutes</div>
    <div class = "results"> Arrival Time: ${eta.toLocaleTimeString()}</div>
     `
    }
    else{
        html += ` 
        <div class = "results">Invalid Input</div>
        `
    }

    results.innerHTML = html;
};
