# Residual Plot Visualizer

This is an interactive educational tool designed to visualize and understand **Residual Plots** in regression analysis. It helps users intuitively grasp the difference between a good model fit and various bad fit scenarios by displaying side-by-side comparisons of the Model Fit (IV vs DV) and the Residual Plot (IV vs Residuals).

![Residual Visualizer Demo](https://placehold.co/600x400?text=Residual+Visualizer+Preview)

## 🎯 Purpose

Residual plots are a crucial diagnostic tool in statistics and machine learning. They reveal patterns in errors that summary statistics (like R-squared) might miss. This application allows you to simulate:

1.  **Good Fit (Linear Relation)**: Demonstrates ideal residual behavior—random noise centered around zero.
2.  **Bad Fit (Non-Linearity)**: Demonstrates what happens when you fit a line to curved data. The residuals show a distinct pattern (e.g., U-shape).
3.  **Bad Fit (Heteroscedasticity)**: Demonstrates non-constant variance. The residuals "fan out" as the value of the independent variable increases.

## 🚀 Features

*   **Interactive Controls**: Toggle between different data generation scenarios instantly.
*   **Dual Charts**:
    *   **Left Chart**: The raw data points with the Regression Line overlaid.
    *   **Right Chart**: The corresponding Residual Plot ($y - \hat{y}$).
*   **Real-time Explanations**: Context-aware information boxes explain what to look for in the current plot.
*   **Dynamic Data**: Regenerate random datasets to see how noise affects the plots.
*   **Modern UI**: Built with a clean, dark-mode aesthetic using CSS variables for easy theming.

## 🛠️ Tech Stack

*   **React 18**: Core UI library.
*   **Vite**: Fast build tool and dev server.
*   **Recharts**: For composable and responsive charts.
*   **Framer Motion**: For smooth UI transitions.
*   **Lucide React**: For consistent iconography.
*   **Vanilla CSS**: For custom, high-performance styling.

## 📦 Installation & Usage

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd residual_plot
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Navigate to `http://localhost:5173` to view the app.

## 📚 What to look for?

| Scenario | Residual Plot Appearance | Diagnosis |
|----------|--------------------------|-----------|
| **Good Fit** | Random scatter, no patterns. | The linear model is appropriate. |
| **Non-Linear** | Curved shape (U or $\cap$). | Missing a non-linear term (e.g., $x^2$). |
| **Heteroscedastic** | Funnel / Fan shape. | Variance is not constant; consider log-transform. |

## 📄 License

MIT
