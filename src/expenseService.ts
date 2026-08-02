import { Expense } from "./expense";

let expenses: Expense[] = [];

export function addExpense(
    id: number,
    name: string,
    amount: number
): void {

    expenses.push({
        id,
        name,
        amount
    });

    console.log("\nExpense Added Successfully!");
}

export function viewExpenses(): void {

    if (expenses.length === 0) {
        console.log("\nNo Expenses Found.");
        return;
    }

    console.log("\n------ Expense List ------");

    for (let expense of expenses) {

        console.log(
            `ID: ${expense.id} | Name: ${expense.name} | Amount: ₹${expense.amount}`
        );

    }
}

export function deleteExpense(id: number): void {

    const index = expenses.findIndex(
        expense => expense.id === id
    );

    if (index !== -1) {

        expenses.splice(index, 1);

        console.log("\nExpense Deleted Successfully!");

    } else {

        console.log("\nExpense Not Found!");

    }
}

export function totalExpense(): void {

    let total = 0;

    for (let expense of expenses) {

        total += expense.amount;

    }

    console.log("\nTotal Expense = ₹" + total);
}