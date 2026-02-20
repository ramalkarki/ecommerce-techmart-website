# Modern React E-Commerce Store

A fully functional e-commerce application built with React and Vite. This project features a dynamic product catalog, user authentication, and a global shopping cart management system.

## Features

* **Product Gallery:** Dynamic rendering of products with detailed view pages.
* **Shopping Cart:** Add, update, and remove items with real-time price calculations using React Context.
* **Authentication:** Secure login and signup flow with persistent sessions via LocalStorage.
* **Responsive Routing:** Smooth page transitions using React Router.
* **Custom Hooks:** Clean and reusable logic for authentication and cart functionality.

## Tech Stack

* **Frontend:** React 19, Vite
* **Routing:** React Router Dom
* **State Management:** React Context API
* **Forms:** React Hook Form
* **Styling:** CSS3

## Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## Project Structure

* `src/context`: Global state management for Auth and Cart.
* `src/components`: Reusable UI elements (Buttons, Cards, Navbar).
* `src/pages`: Main view components (Home, Product Details, Checkout).
* `public/images`: Static assets and product photography.

## License

This project is open-source and available under the [MIT License](LICENSE).