/*
 * @author Marko Skorupan
 * @version 1.0.0
 *@date 2025-11-20
 * @fileoverview " Validate interest calculations and formatting for a 10-year table without loops "
 */ 

package main

import "fmt"

func main() {
	var initial float64
	var rate float64
	fmt.Print("Enter initial value: ")
	fmt.Scan(&initial)
	fmt.Print("Enter intrest rate (e.g., 0.07):")
	fmt.Scan(&rate)

	current := initial

	fmt.Println("Year    Initial value    Interest Gained    Current Value")

	show := func(year int) {
		interest := current * rate
		newValue := current + interest
		fmt.Printf("%-7d $%-15.3f $%-16.2f $%.2f\n",
	year, initial, interest, newValue)
	current= newValue
	}

show(1)
show(2)
show(3)
show(4)
show(5)
show(6)
show(7)
show(8)
show(9)
show(10)
}
