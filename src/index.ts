import * as readline from "readline";

import {
    addExpense,
    viewExpenses,
    deleteExpense,
    totalExpense
} from "./expenseService";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu(): void {

    console.log("\n========== Expense Tracker ==========");
    console.log("1. Add Expense");
    console.log("2. View Expenses");
    console.log("3. Delete Expense");
    console.log("4. Total Expense");
    console.log("5. Exit");

    rl.question("\nEnter your choice: ", (choice: string) => {

        switch (choice) {

            case "1":

                rl.question("Enter Expense ID: ", (idInput: string) => {

                    const id = Number(idInput);

                    rl.question("Enter Expense Name: ", (name: string) => {

                        rl.question("Enter Amount: ", (amountInput: string) => {

                            const amount = Number(amountInput);

                            addExpense(id, name, amount);

                            menu();

                        });

                    });

                });

                break;

            case "2":

                viewExpenses();

                menu();

                break;

            case "3":

                rl.question("Enter Expense ID to Delete: ", (idInput: string) => {

                    const id = Number(idInput);

                    deleteExpense(id);

                    menu();

                });

                break;

            case "4":

                totalExpense();

                menu();

                break;

            case "5":

                console.log("\nThank You!");

                rl.close();

                break;

            default:

                console.log("\nInvalid Choice!");

                menu();

        }

    });

}

menu();