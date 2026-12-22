# Nessa's Stress Lab – Stress and Strain Analysis Laboratory

## 1. Project Overview

Nessa's Stress Lab is a web-based engineering application developed for **EMT 5203 – Experimental Stress Analysis**.

The application performs two-dimensional stress analysis and strain rosette analysis. It allows users to enter stress or strain measurements, calculate important mechanical properties and view graphical representations of the results.

The aim of StressLab is to make experimental stress analysis easier to perform and understand by combining engineering calculations with interactive diagrams.

## 2. Application Features

### 2.1 Two-Dimensional Stress Analysis

The user enters:
- Normal stress in the x-direction (σx).
- Normal stress in the y-direction (σy).
- In-plane shear stress (τxy).
- The angle of the plane being investigated (θ).

The application calculates:
- Maximum and minimum principal stresses.
- Principal stress directions.
- Maximum in-plane shear stress.
- Normal stress on the selected plane.
- Shear stress on the selected plane.

The results are displayed numerically and illustrated using Mohr's Circle and a rotated stress element.

### 2.2 Strain Rosette Analysis

StressLab supports two strain rosette configurations:

- **Rectangular rosette:** 0°, 45° and 90°.
- **Delta rosette:** 0°, 60° and 120°.

The user enters the three measured strains, Young's modulus and Poisson's ratio.

The application calculates:
- Normal strain components (εx and εy).
- Engineering shear strain (γxy).
- Principal strains and their direction.
- Principal stresses.

The strain state is also displayed graphically.

## 3. Engineering Equations

The following relationships are implemented in the JavaScript calculation functions.

### 3.1 Two-Dimensional Stress Analysis

**Average normal stress:**

σavg = (σx + σy) / 2

**Radius of Mohr's Circle:**

R = √[((σx − σy)/2)² + τxy²]

**Principal stresses:**

σ1 = σavg + R

σ2 = σavg − R

**Principal stress direction:**

θp = ½ tan⁻¹[2τxy / (σx − σy)]

The implementation uses the two-argument arctangent function (atan2) to obtain the correct angle based on the stress components.

The second principal direction is 90° from the first.

**Maximum in-plane shear stress:**

τmax = R

**Stress transformation for a plane at angle θ:**

σn = σavg + [(σx − σy)/2]cos(2θ) + τxy sin(2θ)

τn = −[(σx − σy)/2]sin(2θ) + τxy cos(2θ)

### 3.2 Strain Rosette Analysis

The measured strains are used to determine the in-plane strain components.

**Rectangular rosette (0°, 45°, 90°):**

εx = εA

εy = εC

γxy = 2εB − εA − εC

**Delta rosette (0°, 60°, 120°):**

εx = εA

εy = (2/3)(εB + εC) − (1/3)εA

γxy = (2/√3)(εB − εC)

Where εA, εB and εC are the measured strains at the respective gauge angles.

**Principal strains:**

εavg = (εx + εy)/2

Rε = √[((εx − εy)/2)² + (γxy/2)²]

ε1 = εavg + Rε

ε2 = εavg − Rε

**Principal strain direction:**

θε = ½ atan2(γxy, εx − εy)

### 3.3 Conversion of Strains into Stresses

The application uses the plane-stress equations for an isotropic, linear-elastic material.

**Normal stresses:**

σx = E/(1 − ν²)(εx + νεy)

σy = E/(1 − ν²)(εy + νεx)

**Shear stress:**

τxy = E/[2(1 + ν)] γxy

The resulting stress components are then used to calculate the principal stresses.

## 4. Assumptions and Limitations

The calculations are based on the following assumptions:

1. The material is homogeneous and isotropic.
2. The material behaves in a linear-elastic manner.
3. The stress analysis assumes a two-dimensional plane-stress condition.
4. The strain rosettes are correctly positioned at their specified angles.
5. Young's modulus and Poisson's ratio are known material properties.
6. Strain measurements are assumed to be accurate and expressed in microstrain (με).

The application does not account for plastic deformation, material anisotropy or three-dimensional stress effects.

## 5. Sign Conventions and Units

StressLab follows these sign conventions:

- **Normal stress:** Tensile stress is positive, while compressive stress is negative.
- **Shear stress:** Positive and negative shear are distinguished according to the standard two-dimensional stress tensor convention.
- **Strain:** Tensile strain is positive, while compressive strain is negative.
- **Angles:** Measured in degrees, counterclockwise from the positive x-axis.
- **Principal directions:** The second principal direction is perpendicular to the first.

The application uses the following units:

| Quantity | Unit |
|---|---|
| Normal stress | MPa |
| Shear stress | MPa |
| Strain | Microstrain (με) |
| Young's modulus | GPa |
| Poisson's ratio | Dimensionless |
| Angles | Degrees |

For calculations, strain values are converted from microstrain to dimensionless strain, while Young's modulus is converted from GPa to MPa.

## 6. Testing and Validation

The application was tested using four independent test cases. The calculated results were compared with hand calculations to verify the accuracy of the implemented equations.

### Test 1: Two-Dimensional Stress Analysis

**Inputs:**
- σx = 80 MPa
- σy = 40 MPa
- τxy = 30 MPa
- θ = 30°

**Expected results:**

| Parameter | Expected value |
|---|---:|
| Maximum principal stress, σ1 | 96.056 MPa |
| Minimum principal stress, σ2 | 23.944 MPa |
| Maximum shear stress | 36.056 MPa |
| First principal direction | 28.155° |
| Second principal direction | 118.155° |
| Normal stress at 30° | 95.981 MPa |
| Shear stress at 30° | −2.321 MPa |

### Test 2: Two-Dimensional Stress Analysis

**Inputs:**
- σx = 60 MPa
- σy = 20 MPa
- τxy = 0 MPa
- θ = 45°

**Expected results:**

| Parameter | Expected value |
|---|---:|
| Maximum principal stress, σ1 | 60 MPa |
| Minimum principal stress, σ2 | 20 MPa |
| Maximum shear stress | 20 MPa |
| First principal direction | 0° |
| Second principal direction | 90° |
| Normal stress at 45° | 40 MPa |
| Shear stress at 45° | −20 MPa |

### Test 3: Rectangular Strain Rosette

**Inputs:**
- εA = 500 με
- εB = 300 με
- εC = 100 με
- E = 200 GPa
- ν = 0.3

**Expected results:**

| Parameter | Expected value |
|---|---:|
| εx | 500 με |
| εy | 100 με |
| γxy | 0 με |
| Maximum principal strain, ε1 | 500 με |
| Minimum principal strain, ε2 | 100 με |
| Principal strain direction | 0° |
| Maximum principal stress | 116.484 MPa |
| Minimum principal stress | 54.945 MPa |

### Test 4: Delta Strain Rosette

**Inputs:**
- εA = 500 με
- εB = 350 με
- εC = 150 με
- E = 200 GPa
- ν = 0.3

**Expected results:**

| Parameter | Expected value |
|---|---:|
| εx | 500 με |
| εy | 166.667 με |
| γxy | 230.940 με |
| Maximum principal strain, ε1 | 536.092 με |
| Minimum principal strain, ε2 | 130.575 με |
| Principal strain direction | 17.358° |
| Maximum principal stress | 126.432 MPa |
| Minimum principal stress | 64.044 MPa |

**Validation outcome:**

The results produced by StressLab matched the independent hand calculations for all four test cases. The graphical outputs were also checked to ensure that the Mohr's Circle, rotated stress element and strain diagram were displayed.

## 7. Technologies and Development

StressLab was developed using:

- **HTML5:** Structures the application, input fields, navigation and result sections.
- **CSS3:** Defines the layout, visual appearance and responsive design.
- **JavaScript:** Implements the engineering equations, input handling, result calculations and graphical representations.

The application was developed in Visual Studio Code and is designed to run in a modern web browser without requiring specialised engineering software.

## 8. Project File Structure

```text
StressLab/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html` – Defines the structure and content of the application.
- `style.css` – Controls the layout, colours and appearance.
- `script.js` – Contains the engineering calculations and graphical functions.
- `README.md` – Provides project documentation, equations, assumptions and validation results.

## 9. Running the Application

The application can be accessed through its deployed GitHub Pages link.

To run it locally:

1. Download or clone the public GitHub repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

No additional installation is required.

## 11. Conclusion

StressLab demonstrates the practical application of experimental stress analysis principles through a browser-based engineering tool. By integrating stress transformation, Mohr's Circle and strain rosette calculations with graphical representations, the application provides a straightforward way to analyse and interpret two-dimensional stress and strain states.

**Course:** EMT 5203 – Experimental Stress Analysis
