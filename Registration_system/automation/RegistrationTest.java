import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.Scanner;

public class RegistrationTest {

    public static void main(String[] args) {

        // 1️⃣ Initialize WebDriver
        WebDriver driver = new ChromeDriver();
        driver.manage().window().maximize();

        // 2️⃣ Open local HTML page
        // driver.get("file:///C:/Users/Manasa/OneDrive/Desktop/Registration_system/index.html");

        driver.get("http://localhost:8000/index.html");


        System.out.println("Title: " + driver.getTitle());
        System.out.println("URL: " + driver.getCurrentUrl());

        // 3️⃣ Explicit wait
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        try {
            // Wait for firstName field to appear
            WebElement firstName = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("firstName")));

            // -------- NEGATIVE TEST ----------
            firstName.sendKeys("Manasa");
            driver.findElement(By.id("email")).sendKeys("test@gmail.com");
            driver.findElement(By.id("phone")).sendKeys("9876543210");

            // Click register using JS to trigger any attached JS validation
            WebElement submitBtn = driver.findElement(By.id("submitBtn"));
            ((JavascriptExecutor) driver).executeScript("arguments[0].click();", submitBtn);

            Thread.sleep(2000); // small pause to see negative test result

            // -------- POSITIVE TEST ----------
            driver.findElement(By.id("lastName")).sendKeys("Velpula");
            driver.findElement(By.id("password")).sendKeys("StrongPass123");
            driver.findElement(By.id("confirmPassword")).sendKeys("StrongPass123");
            driver.findElement(By.id("terms")).click();

            // Click register again using JS
            ((JavascriptExecutor) driver).executeScript("arguments[0].click();", submitBtn);

            // Wait for success message to appear
            wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("successMsg")));
            System.out.println("Registration submitted successfully!");

        } catch (TimeoutException e) {
            System.out.println("ERROR: Element not found or not visible: " + e.getMessage());
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        // 4️⃣ Keep browser open until user presses Enter
        System.out.println("Press Enter to close the browser...");
        new Scanner(System.in).nextLine();

        // 5️⃣ Close browser
        driver.quit();
    }
}

