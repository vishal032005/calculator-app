document.addEventListener("DOMContentLoaded", () => {  // Ensure the DOM is fully loaded before running the script

    const output = document.getElementById('output'); // select the output display element
    const buttonsContainer = document.querySelector('.buttons'); // select the container holding all buttons
    
    //  if any single button is clicked within when they function is called
    buttonsContainer.addEventListener('click', (event) => {
        if (!event.target.matches('button')) return; // Ignore clicks that are not on buttons
        const button = event.target; // get the clicked button
        const value = button.dataset.value; // get the value associated with the button
        handleInput(value); // process the input value

    });
    // function to handle different button inputs
    function handleInput(value) {

        if (value === 'C') {
            output.value = '';
            return;

        } else if (value === 'X') {
            output.value = output.value.slice(0, -1);
            return;

        }else if(value === '='){
            if (output.value === ''){
                return;

            }
            try{
                const safeExpression = output.value.replace(/[^0-9+\-*/().%]/g, ''); // sanitize input to allow only numbers and operators
                
                if(safeExpression !== output.value){
                    output.value = 'Error';
                    return;

                }

                const result = new Function('return ' +safeExpression)(); // evaluate the expression safely

                if(!isFinite(result)){
                    output.value = 'Error';
                    return;

                }else{
                    output.value = String(result);

                }
            }catch{
                console.error('Invalid expression');
                output.value = 'Error';

            }
            return;

        } else {
            output.value += value;

        }
    }
   
});