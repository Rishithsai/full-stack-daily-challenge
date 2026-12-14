import java.util.Scanner;
public class SwapTwoNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter First Number: ");
        int a = sc.nextInt();
        System.out.print("Enter Second Number: ");
        int b = sc.nextInt();
        int temp = a;
        a = b;
        b = temp;
        System.out.print("After Swapping:");
        System.out.print("First Number = " + a);
        System.out.print("Second Number = " + b);
        sc.close();
    }
}