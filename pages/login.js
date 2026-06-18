exports.LoginPage = class LoginPage {

    constructor(page) {

        this.page = page
        this.EmailorMobile_textbox = page.getByRole('textbox', { name: 'Email or Mobile' })
        this.Password_textbox = page.getByRole('textbox', { name: 'Password' })
        this.SignIn_button = page.getByRole('button', { name: 'Sign In' })

    }

    async gotoLoginPage() {
        await this.page.goto('https://frontend-dot-vvsi-exchange.el.r.appspot.com/login');
    }
    
    async login(EmailorMobile, Password) {
        await this.EmailorMobile_textbox.fill(EmailorMobile)
        await this.Password_textbox.fill(Password)
        await this.SignIn_button.click()
    }

}
