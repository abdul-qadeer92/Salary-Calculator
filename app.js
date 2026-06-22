 const addBonus = salary => salary + (salary * 0.10);

    const calculateSalary = () => {
        let salary = Number(document.getElementById("salary").value);

        if(!salary){
            document.getElementById("result").innerHTML =
            "Please enter a valid salary!";
            return;
        }

        let finalSalary = addBonus(salary);

        document.getElementById("result").innerHTML =
        `Original Salary: Rs ${salary}<br>
         Bonus (10%): Rs ${salary * 0.10}<br>
         Final Salary: Rs ${finalSalary}`;
    };
