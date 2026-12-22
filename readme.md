# Nessa's Stress Lab – Stress and Strain Analysis Laboratory

## 1. About the Project

Nessa's Stress Lab is a web-based engineering tool developed to make stress and strain analysis easier to perform and understand. It allows users to enter experimental or given values, obtain calculated results, and view graphical representations of the behaviour of a stressed material.

The application was developed as part of **EMT 5203 – Experimental Stress Analysis**. It combines engineering calculations with interactive visualisations to help users understand how stresses and strains act within a material.

## 2. What Nessa'sStressLab Does

Nessa'sStressLab has two main analysis sections:

### A. 2D Stress Analysis

Users enter the normal stresses in the x and y directions, the in-plane shear stress, and a selected plane angle.

The application calculates:
- Principal stresses and their directions.
- Maximum in-plane shear stress.
- Normal and shear stresses on the selected plane.

It also displays an interactive Mohr's Circle and a rotated stress element to illustrate the calculated stress state.

### B. Strain Rosette Analysis

StressLab supports two types of strain rosettes:

- **Rectangular rosette:** 0°, 45° and 90°.
- **Delta rosette:** 0°, 60° and 120°.

Users enter the measured strains together with Young's modulus and Poisson's ratio.

The application determines:
- Normal strain components in the x and y directions.
- Engineering shear strain.
- Principal strains and their directions.
- Principal stresses.

A graphical representation of the strain state is also provided.

## 3. How the Application Was Developed

StressLab was built using three main web technologies:

- **HTML:** Provides the structure of the application, including the input fields, navigation, results and diagram areas.
- **CSS:** Controls the appearance, layout, colours and responsiveness of the application.
- **JavaScript:** Performs the engineering calculations, validates inputs, updates results and draws the interactive diagrams.

The application runs directly in a web browser and does not require specialised engineering software to perform the analyses.

The calculations were implemented using the relevant stress transformation, Mohr's Circle and strain rosette relationships. The strain rosette results are also used to determine the corresponding stresses through the plane-stress equations for an isotropic, linear-elastic material.

## 4. Engineering Assumptions

The application uses the following assumptions:

- The material is homogeneous and isotropic.
- The material behaves in a linear-elastic manner.
- Stress analysis is based on a two-dimensional plane-stress condition.
- Strain measurements are taken from correctly positioned strain gauges.
- Young's modulus and Poisson's ratio are entered as material properties.
- Angles are measured in degrees.

## 5. Testing and Validation

The application was tested using independent engineering calculations to check the accuracy of its results.

Four test cases were used:

| Test | Analysis | Inputs |
|---|---|---|
| 1 | 2D stress | σx = 80 MPa, σy = 40 MPa, τxy = 30 MPa, θ = 30° |
| 2 | 2D stress | σx = 60 MPa, σy = 20 MPa, τxy = 0 MPa, θ = 45° |
| 3 | Rectangular rosette | 500, 300 and 100 με; E = 200 GPa; ν = 0.3 |
| 4 | Delta rosette | 500, 350 and 150 με; E = 200 GPa; ν = 0.3 |

The calculated results were compared with independent hand calculations. The application produced matching results for all four test cases.

This testing helped confirm that the calculation functions and graphical outputs were working as intended.

## 6. How to Use StressLab

1. Open the StressLab application in a web browser.
2. Select **2D Stress Analysis** or **Strain Rosette Analysis**.
3. Enter the required values in the input fields.
4. Select the calculation button.
5. View the calculated results and corresponding diagrams.
6. Use the reset button to clear the inputs and perform another analysis.

## 7. Project Structure

The application is organised into three main files:

```text
StressLab/
│
├── index.html    # Application structure
├── style.css     # Styling and page layout
└── script.js     # Calculations and graphical functions
```

## 8. Conclusion

StressLab brings two important areas of experimental stress analysis into one simple, interactive application. By combining numerical calculations with graphical representations, it provides a practical way to analyse stress states and strain rosette measurements.

The project demonstrates how fundamental engineering principles can be implemented using basic web technologies to create an accessible engineering analysis tool.

**Developed for:** EMT 5203 – Experimental Stress Analysis
