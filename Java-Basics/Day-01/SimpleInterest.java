import java.util.Scanner;
public class SimpleInterest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Principal amount: ");
        double principal = sc.nextDouble();
        System.out.print("Enter Rate of Interest: ");
        double rate = sc.nextDouble();
        System.out.print("Enter Time in Years: ");
        double time = sc.nextDouble();

        double si = (principal * rate * time) / 100;
        System.out.print("Simple Interest = " + si);
        sc.close();
    }
}