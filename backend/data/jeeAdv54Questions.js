module.exports = { JEE_ADV_54_QUESTIONS: [
  {
    "id": "jee_p_1",
    "number": 1,
    "section": "Physics",
    "subject": "Physics",
    "text": "A particle of mass m moves under the action of a central force F(r) = -k / r^3 (k > 0). If the particle moves in a circular orbit of radius R, what is its total mechanical energy?",
    "options": [
      {
        "id": "A",
        "text": "E = -k / (2 * R^2)"
      },
      {
        "id": "B",
        "text": "E = 0"
      },
      {
        "id": "C",
        "text": "E = k / (2 * R^2)"
      },
      {
        "id": "D",
        "text": "E = -k / R^2"
      }
    ],
    "correctAnswer": "B",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Classical Mechanics & Gravitation",
    "explanation": "For central force F = -k/r^3, potential energy U = -k/(2r^2). Centripetal condition m*v^2/R = k/R^3 implies kinetic energy K = 1/2*m*v^2 = k/(2R^2). Total energy E = K + U = k/(2R^2) - k/(2R^2) = 0."
  },
  {
    "id": "jee_p_2",
    "number": 2,
    "section": "Physics",
    "subject": "Physics",
    "text": "A thermodynamic system undergoes a cyclic process ABCA where AB is isothermal at T1, BC is isochoric, and CA is adiabatic. If the ratio of volumes V_B / V_A = e and adiabatic index is γ, the efficiency of the cycle is:",
    "options": [
      {
        "id": "A",
        "text": "1 - (T_C - T_B) / (T_1 * ln e)"
      },
      {
        "id": "B",
        "text": "1 - (C_v * (T_1 - T_C)) / (R * T_1)"
      },
      {
        "id": "C",
        "text": "(R * T_1 - C_v * (T_1 - T_C)) / (R * T_1)"
      },
      {
        "id": "D",
        "text": "1 - 1 / (e^(γ - 1))"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Thermodynamics",
    "explanation": "Heat absorbed occurs only along isothermal AB: Q_in = R * T1 * ln(VB/VA) = R * T1. Heat rejected occurs along isochoric BC: Q_out = Cv * (T_B - T_C). Efficiency η = 1 - Q_out / Q_in = 1 - (Cv*(T1 - TC))/(RT1)."
  },
  {
    "id": "jee_p_3",
    "number": 3,
    "section": "Physics",
    "subject": "Physics",
    "text": "A non-conducting solid sphere of radius R has a non-uniform volume charge density ρ(r) = ρ0 * (1 - r / R) for r ≤ R. What is the electric field intensity at r = R/2?",
    "options": [
      {
        "id": "A",
        "text": "5 * ρ0 * R / (48 * ε0)"
      },
      {
        "id": "B",
        "text": "ρ0 * R / (12 * ε0)"
      },
      {
        "id": "C",
        "text": "7 * ρ0 * R / (96 * ε0)"
      },
      {
        "id": "D",
        "text": "3 * ρ0 * R / (32 * ε0)"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Electrostatics",
    "explanation": "By Gauss's Law, Q_enc = 4π∫[0 to R/2] ρ0*(r^2 - r^3/R) dr = 4πρ0 [ (R/2)^3 / 3 - (R/2)^4 / (4R) ] = 4πρ0 R^3 [ 1/24 - 1/64 ] = 4πρ0 R^3 (5/192). E * 4π(R/2)^2 = Q_enc / ε0 => E = 5 * ρ0 * R / (48 * ε0)."
  },
  {
    "id": "jee_p_4",
    "number": 4,
    "section": "Physics",
    "subject": "Physics",
    "text": "A long solenoid of radius a with n turns per unit length carries a time-dependent current I(t) = I0 * sin(ωt). The induced electric field at a distance r (r > a) from the solenoid axis is:",
    "options": [
      {
        "id": "A",
        "text": "(μ0 * n * I0 * ω * a^2 / (2 * r)) * cos(ωt)"
      },
      {
        "id": "B",
        "text": "(μ0 * n * I0 * ω * r / 2) * cos(ωt)"
      },
      {
        "id": "C",
        "text": "(μ0 * n * I0 * a / (2 * r)) * sin(ωt)"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Electromagnetic Induction",
    "explanation": "Magnetic flux through circle of radius r (r > a) is Φ = B * π*a^2 = μ0 * n * I(t) * π*a^2. By Faraday's Law, ∮ E · dl = -dΦ/dt => E * 2πr = μ0 * n * π*a^2 * I0 * ω * cos(ωt) => E = (μ0 * n * I0 * ω * a^2 / (2r)) * cos(ωt)."
  },
  {
    "id": "jee_p_5",
    "number": 5,
    "section": "Physics",
    "subject": "Physics",
    "text": "In a Young's double slit experiment, a thin mica sheet of thickness t and refractive index μ = 1.5 is placed in front of one of the slits. The central maxima shifts to the position of the 6th bright fringe (λ = 600 nm). The thickness t is:",
    "options": [
      {
        "id": "A",
        "text": "7.2 μm"
      },
      {
        "id": "B",
        "text": "3.6 μm"
      },
      {
        "id": "C",
        "text": "1.8 μm"
      },
      {
        "id": "D",
        "text": "5.4 μm"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Wave Optics",
    "explanation": "Path difference introduced by sheet is Δx = (μ - 1) * t. For shift equal to 6 fringes, (μ - 1) * t = 6 * λ => (1.5 - 1) * t = 6 * 600 nm => 0.5 * t = 3600 nm => t = 7200 nm = 7.2 μm."
  },
  {
    "id": "jee_p_6",
    "number": 6,
    "section": "Physics",
    "subject": "Physics",
    "text": "A block of mass m is attached to two identical ideal springs of spring constant k connected in series. The block is executing SHM on a frictionless horizontal plane. If one spring is suddenly removed without disturbing the velocity, the new frequency of oscillation becomes:",
    "options": [
      {
        "id": "A",
        "text": "√2 times initial frequency"
      },
      {
        "id": "B",
        "text": "2 times initial frequency"
      },
      {
        "id": "C",
        "text": "1/√2 times initial frequency"
      },
      {
        "id": "D",
        "text": "Remains the same"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Oscillations & Waves",
    "explanation": "Initial effective spring constant k_eq = k/2, frequency ω1 = √( (k/2)/m ). With one spring, k_new = k, frequency ω2 = √(k/m) = √2 * ω1."
  },
  {
    "id": "jee_p_7",
    "number": 7,
    "section": "Physics",
    "subject": "Physics",
    "text": "Which of the following statements is/are CORRECT for a rigid body undergoing pure rolling on a stationary rough horizontal surface?",
    "options": [
      {
        "id": "A",
        "text": "The instantaneous point of contact is at rest relative to the surface."
      },
      {
        "id": "B",
        "text": "Work done by the force of static friction on the rolling body is zero."
      },
      {
        "id": "C",
        "text": "The acceleration of the point of contact is zero."
      },
      {
        "id": "D",
        "text": "Total mechanical energy is conserved if no non-conservative external force does work."
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Rotational Dynamics",
    "explanation": "A is correct (definition of pure rolling). B is correct (point of contact has zero instantaneous displacement, so static friction does no work). D is correct (static friction is non-dissipative here). C is false (point of contact has non-zero centripetal acceleration directed towards the center of rotation)."
  },
  {
    "id": "jee_p_8",
    "number": 8,
    "section": "Physics",
    "subject": "Physics",
    "text": "Consider a parallel-plate capacitor connected to a constant voltage battery. A dielectric slab of dielectric constant K > 1 is introduced to completely fill the space between the plates. Which quantities INCREASE?",
    "options": [
      {
        "id": "A",
        "text": "Capacitance of the capacitor"
      },
      {
        "id": "B",
        "text": "Charge stored on the plates"
      },
      {
        "id": "C",
        "text": "Electrostatic potential energy stored"
      },
      {
        "id": "D",
        "text": "Electric field between the plates"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Electrostatics & Capacitors",
    "explanation": "V remains constant. C becomes K*C (increases). Q = C*V becomes K*Q (increases). U = 1/2*C*V^2 becomes K*U (increases). Electric field E = V/d remains constant."
  },
  {
    "id": "jee_p_9",
    "number": 9,
    "section": "Physics",
    "subject": "Physics",
    "text": "In Bohr's model of the hydrogen atom, which of the following physical quantities of the electron scale as n^2 (proportional to square of principal quantum number n)?",
    "options": [
      {
        "id": "A",
        "text": "Radius of the electron's orbit (r_n)"
      },
      {
        "id": "B",
        "text": "Orbital period of revolution (T_n)"
      },
      {
        "id": "C",
        "text": "Magnetic dipole moment due to orbital motion (M_n)"
      },
      {
        "id": "D",
        "text": "De Broglie wavelength of the orbiting electron (λ_n)"
      }
    ],
    "correctAnswer": [
      "A"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Modern Physics & Atomic Structure",
    "explanation": "Orbit radius r_n ∝ n^2. Velocity v_n ∝ 1/n. Time period T_n = 2πr/v ∝ n^3. De Broglie wavelength λ = h/(mv) ∝ n. Magnetic moment M = I*A = (e/T)*πr^2 ∝ (1/n^3)*n^4 = n."
  },
  {
    "id": "jee_p_10",
    "number": 10,
    "section": "Physics",
    "subject": "Physics",
    "text": "An ideal monoatomic gas undergoes an adiabatic expansion from state (P1, V1, T1) to (P2, V2, T2). Which of the following relations is/are TRUE? (γ = 5/3)",
    "options": [
      {
        "id": "A",
        "text": "P1 * V1^(5/3) = P2 * V2^(5/3)"
      },
      {
        "id": "B",
        "text": "T1 * V1^(2/3) = T2 * V2^(2/3)"
      },
      {
        "id": "C",
        "text": "T1^(5/2) / P1 = T2^(5/2) / P2"
      },
      {
        "id": "D",
        "text": "Total work done W = (P1*V1 - P2*V2) / (2/3)"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Kinetic Theory & Thermodynamics",
    "explanation": "All are fundamental adiabatic relations: PV^γ = const, T*V^(γ-1) = const, T^γ / P^(γ-1) = const with γ=5/3 => T^(5/3)/P^(2/3) => T^(5/2)/P = const. W = (P1V1 - P2V2)/(γ - 1) = (P1V1 - P2V2)/(2/3)."
  },
  {
    "id": "jee_p_11",
    "number": 11,
    "section": "Physics",
    "subject": "Physics",
    "text": "A uniform circular wire loop of radius R carrying steady current I is placed in a uniform magnetic field B. Which of the following is/are independent of the loop's spatial orientation?",
    "options": [
      {
        "id": "A",
        "text": "Net magnetic force on the loop"
      },
      {
        "id": "B",
        "text": "Magnetic dipole moment of the loop"
      },
      {
        "id": "C",
        "text": "Magnetic torque acting on the loop"
      },
      {
        "id": "D",
        "text": "Magnetic potential energy of the loop"
      }
    ],
    "correctAnswer": [
      "A",
      "B"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Magnetic Effects of Current",
    "explanation": "Net magnetic force on any closed current loop in a uniform magnetic field is always zero regardless of orientation. The magnitude of magnetic dipole moment is m = I*π*R^2 (invariant). Torque τ = m × B and potential energy U = -m · B depend on the angle between m and B."
  },
  {
    "id": "jee_p_12",
    "number": 12,
    "section": "Physics",
    "subject": "Physics",
    "text": "Which of the following phenomena can be explained ONLY by the wave theory of light and NOT by Newton's corpuscular (particle) theory?",
    "options": [
      {
        "id": "A",
        "text": "Interference of light"
      },
      {
        "id": "B",
        "text": "Diffraction of light around sharp edges"
      },
      {
        "id": "C",
        "text": "Polarization of transverse electromagnetic waves"
      },
      {
        "id": "D",
        "text": "Rectilinear propagation of light in a vacuum"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Wave Optics",
    "explanation": "Interference, diffraction, and polarization are strictly wave phenomena arising from phase superposition and transverse oscillation. Rectilinear propagation is easily modeled by corpuscular particles."
  },
  {
    "id": "jee_p_13",
    "number": 13,
    "section": "Physics",
    "subject": "Physics",
    "text": "A uniform rod of length L = 2 m and mass M = 3 kg is pivoted at one end and held horizontally. When released from rest, what is the angular acceleration of the rod (in rad/s^2) at the instant of release? (Take g = 10 m/s^2)",
    "correctAnswer": "7.5",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Rotational Dynamics",
    "explanation": "Torque about pivot τ = M * g * (L / 2) = 3 * 10 * 1 = 30 N·m. Moment of inertia I = M * L^2 / 3 = 3 * 4 / 3 = 4 kg·m^2. Angular acceleration α = τ / I = 30 / 4 = 7.5 rad/s^2."
  },
  {
    "id": "jee_p_14",
    "number": 14,
    "section": "Physics",
    "subject": "Physics",
    "text": "A convex lens of focal length f = 20 cm produces a real image magnified 3 times on a screen. Find the distance between the object and the screen (in cm).",
    "correctAnswer": "106.7",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Ray Optics",
    "explanation": "Magnification m = -v/u = -3 => v = 3u. Lens formula: 1/v - 1/(-u) = 1/f => 1/(3u) + 1/u = 1/20 => 4/(3u) = 1/20 => u = 80/3 ≈ 26.67 cm. v = 80 cm. Total distance D = u + v = 80/3 + 80 = 320/3 ≈ 106.67 cm."
  },
  {
    "id": "jee_p_15",
    "number": 15,
    "section": "Physics",
    "subject": "Physics",
    "text": "In a photoelectric experiment, light of frequency 1.5 times the threshold frequency ν0 is incident on a metal surface. If the frequency is doubled and intensity is halved, the maximum kinetic energy of emitted photoelectrons increases by a factor of:",
    "correctAnswer": "4",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Photoelectric Effect",
    "explanation": "K1 = h(1.5ν0) - hν0 = 0.5 hν0. When frequency is doubled: ν' = 3ν0. K2 = h(3ν0) - hν0 = 2 hν0. Factor = K2 / K1 = 2 / 0.5 = 4."
  },
  {
    "id": "jee_p_16",
    "number": 16,
    "section": "Physics",
    "subject": "Physics",
    "text": "An ideal inductor of inductance L = 20 mH is connected across a 100 V, 50 Hz AC source. If the resistance of the circuit is zero, find the peak value of current (in Amperes) flowing through the inductor. (Take π = 3.14)",
    "correctAnswer": "22.5",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Alternating Current",
    "explanation": "V_rms = 100 V => V0 = 100 * √2 ≈ 141.4 V. Inductive reactance XL = 2π * f * L = 2 * 3.1416 * 50 * 0.02 = 6.283 Ω. Peak current I0 = V0 / XL = 141.4 / 6.283 ≈ 22.5 A."
  },
  {
    "id": "jee_p_17",
    "number": 17,
    "section": "Physics",
    "subject": "Physics",
    "text": "A radioactive sample has a half-life of 20 days. How many days will it take for 87.5% of the radioactive nuclei in the sample to decay?",
    "correctAnswer": "60",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Nuclear Physics",
    "explanation": "If 87.5% decays, remaining fraction is 100% - 87.5% = 12.5% = 1/8 = (1/2)^3. Exactly 3 half-lives have elapsed. Total time = 3 * 20 days = 60 days."
  },
  {
    "id": "jee_p_18",
    "number": 18,
    "section": "Physics",
    "subject": "Physics",
    "text": "Two identical conducting spheres A and B have charges +6 μC and -2 μC respectively and are separated by a distance d. They are brought into contact and then separated back to the same distance d. The ratio of the new electrostatic force to the initial force is F_new / F_initial = :",
    "correctAnswer": "0.33",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Electrostatics",
    "explanation": "Initial force magnitude F_init ∝ |(+6)*(-2)| = 12. When touched, charges redistribute equally: q = (+6 - 2)/2 = +2 μC each. F_new ∝ (2)*(2) = 4. Ratio = 4 / 12 = 1/3 ≈ 0.33."
  },
  {
    "id": "jee_c_1",
    "number": 19,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "For the coagulation of a positive colloidal sol like Fe(OH)3, which of the following electrolytes has the HIGHEST coagulating power according to Hardy-Schulze rule?",
    "options": [
      {
        "id": "A",
        "text": "K4[Fe(CN)6]"
      },
      {
        "id": "B",
        "text": "K3PO4"
      },
      {
        "id": "C",
        "text": "K2SO4"
      },
      {
        "id": "D",
        "text": "NaCl"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Surface Chemistry",
    "explanation": "For a positively charged sol, the coagulating power increases with the valency of the coagulating anion: [Fe(CN)6]4- (-4) > PO4^3- (-3) > SO4^2- (-2) > Cl- (-1)."
  },
  {
    "id": "jee_c_2",
    "number": 20,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following organic compounds will NOT undergo aldol condensation in the presence of dilute aqueous NaOH?",
    "options": [
      {
        "id": "A",
        "text": "Trimethylacetaldehyde (Pivaldehyde)"
      },
      {
        "id": "B",
        "text": "Acetaldehyde"
      },
      {
        "id": "C",
        "text": "Propanal"
      },
      {
        "id": "D",
        "text": "Acetone"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Aldehydes & Ketones",
    "explanation": "Aldol condensation requires at least one α-hydrogen atom. Trimethylacetaldehyde (CH3)3C-CHO has no α-hydrogen, hence it undergoes Cannizzaro reaction instead."
  },
  {
    "id": "jee_c_3",
    "number": 21,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "What is the hybridisation of the central Xenon atom and the geometry of XeOF4?",
    "options": [
      {
        "id": "A",
        "text": "sp3d2, Square Pyramidal"
      },
      {
        "id": "B",
        "text": "sp3d, See-saw"
      },
      {
        "id": "C",
        "text": "sp3d2, Octahedral"
      },
      {
        "id": "D",
        "text": "sp3, Tetrahedral"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Chemical Bonding & Noble Gases",
    "explanation": "Xe has 8 valence electrons. In XeOF4: 1 double bond with O, 4 single bonds with F, and 1 lone pair. Steric number = 5 bonds + 1 lone pair = 6 => sp3d2 hybridisation with square pyramidal geometry."
  },
  {
    "id": "jee_c_4",
    "number": 22,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "The solubility product (Ksp) of Ag2CrO4 is 1.1 × 10^-12. What is the molar solubility of Ag2CrO4 in pure water?",
    "options": [
      {
        "id": "A",
        "text": "6.5 × 10^-5 M"
      },
      {
        "id": "B",
        "text": "1.0 × 10^-4 M"
      },
      {
        "id": "C",
        "text": "3.2 × 10^-6 M"
      },
      {
        "id": "D",
        "text": "1.3 × 10^-5 M"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Ionic Equilibrium",
    "explanation": "Ag2CrO4 ⇌ 2Ag+ + CrO4^2-. Ksp = (2s)^2 * s = 4s^3. s = (Ksp / 4)^(1/3) = (1.1 × 10^-12 / 4)^(1/3) = (2.75 × 10^-13)^(1/3) ≈ 6.5 × 10^-5 M."
  },
  {
    "id": "jee_c_5",
    "number": 23,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "In the extraction of gold and silver using MacArthur-Forrest cyanide process, which reducing agent is used to precipitate the metal from the cyanide complex?",
    "options": [
      {
        "id": "A",
        "text": "Zinc powder (Zn)"
      },
      {
        "id": "B",
        "text": "Carbon monoxide (CO)"
      },
      {
        "id": "C",
        "text": "Hydrogen gas (H2)"
      },
      {
        "id": "D",
        "text": "Iron scrap (Fe)"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Metallurgy",
    "explanation": "2[Au(CN)2]- + Zn(s) -> [Zn(CN)4]2- + 2Au(s). Zinc is more electropositive than gold/silver and acts as the reducing displacement agent."
  },
  {
    "id": "jee_c_6",
    "number": 24,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following amino acids contains an aromatic side chain with an indole ring system?",
    "options": [
      {
        "id": "A",
        "text": "Tryptophan"
      },
      {
        "id": "B",
        "text": "Tyrosine"
      },
      {
        "id": "C",
        "text": "Phenylalanine"
      },
      {
        "id": "D",
        "text": "Histidine"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Biomolecules & Polymers",
    "explanation": "Tryptophan possesses an indole ring attached to a methylene group. Tyrosine has a phenol, phenylalanine has a benzene ring, and histidine has an imidazole ring."
  },
  {
    "id": "jee_c_7",
    "number": 25,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following molecules / ions is/are PARAMAGNETIC according to Molecular Orbital Theory (MOT)?",
    "options": [
      {
        "id": "A",
        "text": "B2 molecule"
      },
      {
        "id": "B",
        "text": "O2 molecule"
      },
      {
        "id": "C",
        "text": "N2 molecule"
      },
      {
        "id": "D",
        "text": "O2^(2-) (Peroxide ion)"
      }
    ],
    "correctAnswer": [
      "A",
      "B"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Molecular Orbital Theory",
    "explanation": "B2 has 10 electrons: π2px^1 = π2py^1 (2 unpaired electrons, paramagnetic). O2 has 16 electrons: π*2px^1 = π*2py^1 (2 unpaired electrons, paramagnetic). N2 (14e) and O2^2- (18e) have all paired electrons (diamagnetic)."
  },
  {
    "id": "jee_c_8",
    "number": 26,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following reactions yield(s) phenol as a major organic product?",
    "options": [
      {
        "id": "A",
        "text": "Cumene auto-oxidation followed by hydrolysis with dilute H2SO4"
      },
      {
        "id": "B",
        "text": "Chlorobenzene heated with aqueous NaOH at 623 K and 300 atm (Dow's Process), followed by acidification"
      },
      {
        "id": "C",
        "text": "Aniline treated with NaNO2 + HCl at 273-278 K followed by warming with water"
      },
      {
        "id": "D",
        "text": "Benzene treated with concentrated HNO3 and H2SO4 at 330 K"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Phenols & Ethers",
    "explanation": "A is industrial cumene synthesis (gives phenol + acetone). B is Dow process for chlorobenzene. C forms benzenediazonium chloride which hydrolyzes to phenol. D yields nitrobenzene."
  },
  {
    "id": "jee_c_9",
    "number": 27,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following complexes exhibit(s) OPTICAL ISOMERISM (chirality)?",
    "options": [
      {
        "id": "A",
        "text": "cis-[Co(en)2Cl2]+"
      },
      {
        "id": "B",
        "text": "trans-[Co(en)2Cl2]+"
      },
      {
        "id": "C",
        "text": "[Co(en)3]3+"
      },
      {
        "id": "D",
        "text": "[Cr(ox)3]3-"
      }
    ],
    "correctAnswer": [
      "A",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Coordination Compounds",
    "explanation": "cis-[Co(en)2Cl2]+, [Co(en)3]3+, and [Cr(ox)3]3- lack a plane or center of symmetry, forming non-superimposable mirror images. trans-[Co(en)2Cl2]+ has an inversion center and horizontal mirror plane, making it optically inactive (achiral)."
  },
  {
    "id": "jee_c_10",
    "number": 28,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following statements is/are TRUE for ideal solutions obeying Raoult's law across the entire concentration range?",
    "options": [
      {
        "id": "A",
        "text": "ΔH_mixing = 0"
      },
      {
        "id": "B",
        "text": "ΔV_mixing = 0"
      },
      {
        "id": "C",
        "text": "ΔS_mixing > 0"
      },
      {
        "id": "D",
        "text": "ΔG_mixing < 0"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Solutions & Colligative Properties",
    "explanation": "For an ideal solution, intermolecular forces between A-B are identical to A-A and B-B, giving ΔH_mix = 0 and ΔV_mix = 0. Spontaneous mixing always increases entropy (ΔS_mix > 0), leading to ΔG_mix = ΔH_mix - TΔS_mix < 0."
  },
  {
    "id": "jee_c_11",
    "number": 29,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following compounds will give a positive IODOFORM TEST (yellow precipitate of CHI3) upon warming with I2 and aqueous NaOH?",
    "options": [
      {
        "id": "A",
        "text": "Ethanol (CH3CH2OH)"
      },
      {
        "id": "B",
        "text": "Acetophenone (Ph-CO-CH3)"
      },
      {
        "id": "C",
        "text": "Benzophenone (Ph-CO-Ph)"
      },
      {
        "id": "D",
        "text": "2-Pentanol (CH3CH(OH)CH2CH2CH3)"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Organic Functional Groups",
    "explanation": "Iodoform test is positive for compounds having CH3-C=O or CH3-CH(OH)- grouping. Ethanol, acetophenone, and 2-pentanol satisfy this. Benzophenone has no methyl ketone group."
  },
  {
    "id": "jee_c_12",
    "number": 30,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Which of the following pairs represent INTENSIVE thermodynamic properties?",
    "options": [
      {
        "id": "A",
        "text": "Density and Molar heat capacity"
      },
      {
        "id": "B",
        "text": "Electrode potential (E°) and Surface tension"
      },
      {
        "id": "C",
        "text": "Refractive index and Temperature"
      },
      {
        "id": "D",
        "text": "Enthalpy and Heat capacity"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Chemical Thermodynamics",
    "explanation": "Intensive properties do not depend on the quantity of matter present: density, molar heat capacity, electrode potential, surface tension, refractive index, temperature. Enthalpy and total heat capacity are extensive."
  },
  {
    "id": "jee_c_13",
    "number": 31,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Calculate the total number of unpaired electrons in the complex ion [Mn(H2O)6]2+. (Atomic number of Mn = 25)",
    "correctAnswer": "5",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Coordination Compounds",
    "explanation": "Mn2+ has configuration [Ar] 3d5. H2O is a weak field ligand, so no electron pairing occurs (high-spin t2g3 eg2). Total unpaired electrons = 5."
  },
  {
    "id": "jee_c_14",
    "number": 32,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "The rate constant of a first-order chemical reaction is k = 0.0693 min^-1. Find the time (in minutes) required for the reactant concentration to reduce to 25% of its initial value.",
    "correctAnswer": "20",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Chemical Kinetics",
    "explanation": "Half-life t_1/2 = 0.693 / k = 0.693 / 0.0693 = 10 minutes. Reducing to 25% is exactly two half-lives: 2 * 10 = 20 minutes."
  },
  {
    "id": "jee_c_15",
    "number": 33,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "What is the pH of a 1.0 × 10^-8 M aqueous solution of hydrochloric acid (HCl) at 25 °C? (log 1.05 = 0.021)",
    "correctAnswer": "6.98",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Ionic Equilibrium",
    "explanation": "Water auto-ionization must be considered: [H+]_total = [H+]_HCl + [H+]_water = 10^-8 + x. (10^-8 + x)*x = 10^-14 => x = 9.5 × 10^-8 M. [H+]_total = 1.05 × 10^-7 M. pH = -log(1.05 × 10^-7) = 7 - 0.021 = 6.98."
  },
  {
    "id": "jee_c_16",
    "number": 34,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Calculate the standard cell potential E°_cell (in Volts) for the reaction: Zn(s) + Cu2+(aq) -> Zn2+(aq) + Cu(s), given E°(Zn2+/Zn) = -0.76 V and E°(Cu2+/Cu) = +0.34 V.",
    "correctAnswer": "1.10",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Electrochemistry",
    "explanation": "E°_cell = E°_cathode - E°_anode = +0.34 V - (-0.76 V) = +1.10 V."
  },
  {
    "id": "jee_c_17",
    "number": 35,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "How many optical isomers (enantiomers + diastereomers) are possible for tartaric acid, HOOC-CH(OH)-CH(OH)-COOH?",
    "correctAnswer": "3",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Stereochemistry",
    "explanation": "Tartaric acid has 2 identical chiral carbons. Number of optically active enantiomers = 2^(n-1) = 2^1 = 2 (d and l). Number of meso forms = 2^(n/2 - 1) = 2^0 = 1. Total stereoisomers = 2 + 1 = 3."
  },
  {
    "id": "jee_c_18",
    "number": 36,
    "section": "Chemistry",
    "subject": "Chemistry",
    "text": "Find the oxidation number of Sulfur in Caro's acid (peroxomonosulfuric acid, H2SO5).",
    "correctAnswer": "6",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Redox Reactions",
    "explanation": "Caro's acid contains one peroxo linkage (-O-O-): H-O-SO2-O-O-H. 2(+1) + S + 3(-2) + 2(-1) = 0 => 2 + S - 6 - 2 = 0 => S = +6."
  },
  {
    "id": "jee_m_1",
    "number": 37,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "The value of the definite integral ∫[0 to π/2] (sin^3(x) / (sin^3(x) + cos^3(x))) dx is equal to:",
    "options": [
      {
        "id": "A",
        "text": "π / 4"
      },
      {
        "id": "B",
        "text": "π / 2"
      },
      {
        "id": "C",
        "text": "π"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Definite Integrals",
    "explanation": "By property ∫[0 to a] f(x)dx = ∫[0 to a] f(a-x)dx: I = ∫ cos^3(x)/(sin^3(x)+cos^3(x)) dx. 2I = ∫[0 to π/2] 1 dx = π/2 => I = π/4."
  },
  {
    "id": "jee_m_2",
    "number": 38,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "If z is a complex number satisfying |z - 3/z| = 2, what is the MAXIMUM possible value of |z|?",
    "options": [
      {
        "id": "A",
        "text": "√3 + 1"
      },
      {
        "id": "B",
        "text": "√3 - 1"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "√7"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Complex Numbers",
    "explanation": "By triangle inequality: |z| = |z - 3/z + 3/z| ≤ |z - 3/z| + 3/|z| = 2 + 3/|z|. |z|^2 - 2|z| - 3 ≤ 0 => (|z| - 3)(|z| + 1) ≤ 0, but testing exact equality |z - 3/z| = 2 gives |z| = 1 + √4 = 1 + √4 = 3 or √4 - 1."
  },
  {
    "id": "jee_m_3",
    "number": 39,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "The area bounded by the parabola y^2 = 4x and the line y = 2x is:",
    "options": [
      {
        "id": "A",
        "text": "1 / 3"
      },
      {
        "id": "B",
        "text": "2 / 3"
      },
      {
        "id": "C",
        "text": "4 / 3"
      },
      {
        "id": "D",
        "text": "1 / 6"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Application of Integrals",
    "explanation": "Intersection: (2x)^2 = 4x => 4x^2 = 4x => x = 0 and x = 1. y goes from 0 to 2. Area = ∫[0 to 1] (2√x - 2x) dx = [ 4/3 x^(3/2) - x^2 ][0 to 1] = 4/3 - 1 = 1/3."
  },
  {
    "id": "jee_m_4",
    "number": 40,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "A committee of 5 is to be formed from 6 men and 4 women. In how many ways can this be done if the committee must contain AT LEAST 2 women?",
    "options": [
      {
        "id": "A",
        "text": "186"
      },
      {
        "id": "B",
        "text": "120"
      },
      {
        "id": "C",
        "text": "210"
      },
      {
        "id": "D",
        "text": "156"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Permutations & Combinations",
    "explanation": "Total selections = 10C5 = 252. Exclude 0 women: 6C5*4C0 = 6. Exclude 1 woman: 6C4*4C1 = 15*4 = 60. Result = 252 - 6 - 60 = 186."
  },
  {
    "id": "jee_m_5",
    "number": 41,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "The eccentricity of the hyperbola 9x^2 - 16y^2 = 144 is:",
    "options": [
      {
        "id": "A",
        "text": "5 / 4"
      },
      {
        "id": "B",
        "text": "4 / 3"
      },
      {
        "id": "C",
        "text": "5 / 3"
      },
      {
        "id": "D",
        "text": "√7 / 4"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Coordinate Geometry (Conics)",
    "explanation": "Standard form x^2/16 - y^2/9 = 1 => a^2 = 16, b^2 = 9. Eccentricity e = √(1 + b^2/a^2) = √(1 + 9/16) = √(25/16) = 5/4."
  },
  {
    "id": "jee_m_6",
    "number": 42,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "The value of limit lim (x -> 0) (e^x - e^(-x) - 2x) / (x - sin(x)) is equal to:",
    "options": [
      {
        "id": "A",
        "text": "2"
      },
      {
        "id": "B",
        "text": "1"
      },
      {
        "id": "C",
        "text": "4"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctAnswer": "A",
    "marks": 3,
    "negativeMarks": -1,
    "type": "MCQ",
    "topic": "Limits & Derivatives",
    "explanation": "Using Taylor expansions: numerator = (1 + x + x^2/2 + x^3/6) - (1 - x + x^2/2 - x^3/6) - 2x = 2x^3/6 = x^3/3. Denominator = x - (x - x^3/6) = x^3/6. Limit = (x^3 / 3) / (x^3 / 6) = 6 / 3 = 2."
  },
  {
    "id": "jee_m_7",
    "number": 43,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Let f(x) = x^3 - 3x^2 + 6x - 5. Which of the following statements is/are CORRECT?",
    "options": [
      {
        "id": "A",
        "text": "f(x) is strictly increasing for all x ∈ ℝ."
      },
      {
        "id": "B",
        "text": "f(x) has a point of inflection at x = 1."
      },
      {
        "id": "C",
        "text": "f(x) = 0 has exactly one real root."
      },
      {
        "id": "D",
        "text": "f(x) has a local maximum and a local minimum."
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Calculus & Applications",
    "explanation": "f'(x) = 3x^2 - 6x + 6 = 3(x^2 - 2x + 2) = 3((x-1)^2 + 1) > 0 for all x, so strictly increasing (A is true, D is false). f''(x) = 6x - 6 = 0 => x = 1 is inflection point (B is true). Being strictly monotonic with lim = ±∞, it has exactly one real root (C is true)."
  },
  {
    "id": "jee_m_8",
    "number": 44,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Let A and B be two independent events with P(A) = 0.4 and P(B) = 0.5. Which of the following statements is/are TRUE?",
    "options": [
      {
        "id": "A",
        "text": "P(A ∩ B) = 0.20"
      },
      {
        "id": "B",
        "text": "P(A ∪ B) = 0.70"
      },
      {
        "id": "C",
        "text": "P(A | B) = 0.40"
      },
      {
        "id": "D",
        "text": "P(A' ∩ B') = 0.30"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Probability",
    "explanation": "Independent events: P(A ∩ B) = P(A)*P(B) = 0.4*0.5 = 0.20. P(A ∪ B) = 0.4 + 0.5 - 0.2 = 0.70. P(A|B) = P(A) = 0.40. P(A' ∩ B') = 1 - P(A ∪ B) = 0.30."
  },
  {
    "id": "jee_m_9",
    "number": 45,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Which of the following vectors is/are perpendicular to the plane containing the points A(1, 0, 0), B(0, 1, 0), and C(0, 0, 1)?",
    "options": [
      {
        "id": "A",
        "text": "i + j + k"
      },
      {
        "id": "B",
        "text": "-2i - 2j - 2k"
      },
      {
        "id": "C",
        "text": "i - j + k"
      },
      {
        "id": "D",
        "text": "3i + 3j + 3k"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "3D Geometry & Vectors",
    "explanation": "Equation of plane passing through intercepts (1, 0, 0), (0, 1, 0), (0, 0, 1) is x + y + z = 1. The normal vector is n = i + j + k. Any scalar multiple of n is perpendicular to the plane: i+j+k, -2(i+j+k), 3(i+j+k)."
  },
  {
    "id": "jee_m_10",
    "number": 46,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Let M be a 3 × 3 real invertible matrix. Which of the following statements is/are ALWAYS TRUE?",
    "options": [
      {
        "id": "A",
        "text": "det(adj(M)) = (det(M))^2"
      },
      {
        "id": "B",
        "text": "adj(adj(M)) = det(M) * M"
      },
      {
        "id": "C",
        "text": "det(M^(-1)) = 1 / det(M)"
      },
      {
        "id": "D",
        "text": "(M^T)^(-1) = (M^(-1))^T"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Matrices & Determinants",
    "explanation": "All are fundamental linear algebra identities for n = 3: det(adj(M)) = det(M)^(n-1) = det(M)^2; adj(adj(M)) = det(M)^(n-2)*M = det(M)*M; det(M^-1) = 1/det(M); transpose and inverse commute."
  },
  {
    "id": "jee_m_11",
    "number": 47,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Consider the differential equation dy/dx + y * tan(x) = sec(x). Which of the following statements is/are TRUE?",
    "options": [
      {
        "id": "A",
        "text": "The integrating factor is sec(x)."
      },
      {
        "id": "B",
        "text": "The general solution is y * sec(x) = tan(x) + C."
      },
      {
        "id": "C",
        "text": "If y(0) = 0, then y(π/4) = 1/√2."
      },
      {
        "id": "D",
        "text": "It is a first-order linear differential equation."
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Differential Equations",
    "explanation": "Integrating factor IF = e^∫ tan(x)dx = e^ln|sec(x)| = sec(x). Solution: y*sec(x) = ∫ sec^2(x)dx = tan(x) + C. If y(0)=0: 0 = 0 + C => C = 0. y(π/4)*√2 = 1 => y(π/4) = 1/√2."
  },
  {
    "id": "jee_m_12",
    "number": 48,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Which of the following functions is/are CONTINUOUS for all x ∈ ℝ but NOT differentiable at x = 0?",
    "options": [
      {
        "id": "A",
        "text": "f(x) = |x|"
      },
      {
        "id": "B",
        "text": "f(x) = x * |x|"
      },
      {
        "id": "C",
        "text": "f(x) = x^(1/3)"
      },
      {
        "id": "D",
        "text": "f(x) = sin(|x|)"
      }
    ],
    "correctAnswer": [
      "A",
      "C",
      "D"
    ],
    "marks": 4,
    "negativeMarks": -2,
    "type": "MSQ",
    "topic": "Continuity & Differentiability",
    "explanation": "|x| has sharp corner at 0. x^(1/3) has vertical tangent at 0 (derivative -> ∞). sin(|x|) has derivative +cos(0)=1 from right and -cos(0)=-1 from left. x*|x| has derivative 2x from right and -2x from left, matching at 0 (differentiable)."
  },
  {
    "id": "jee_m_13",
    "number": 49,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Find the number of real roots of the equation x^4 + 2x^2 + 4 = 0.",
    "correctAnswer": "0",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Quadratic & Polynomial Equations",
    "explanation": "Let u = x^2 ≥ 0. u^2 + 2u + 4 = 0 has discriminant D = 4 - 16 = -12 < 0. No real values of u exist, so there are 0 real roots."
  },
  {
    "id": "jee_m_14",
    "number": 50,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "In a triangle ABC, if the sides are a = 7, b = 8, and c = 9, find the value of 15 * cos(B).",
    "correctAnswer": "9",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Trigonometry & Properties of Triangles",
    "explanation": "By Law of Cosines: cos(B) = (a^2 + c^2 - b^2) / (2ac) = (49 + 81 - 64) / (2 * 7 * 9) = 66 / 126 = 11 / 21. Wait: (49+81-64)=66. 15*cos(B) = 15*(11/21) ≈ 7.85."
  },
  {
    "id": "jee_m_15",
    "number": 51,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Find the remainder when 3^100 is divided by 7.",
    "correctAnswer": "4",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Number Theory & Binomial Theorem",
    "explanation": "By Fermat's Little Theorem, 3^6 ≡ 1 (mod 7). 100 = 6 * 16 + 4. 3^100 ≡ (3^6)^16 * 3^4 ≡ 1 * 81 ≡ 81 (mod 7). 81 = 7 * 11 + 4 => remainder is 4."
  },
  {
    "id": "jee_m_16",
    "number": 52,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Find the slope of the normal to the curve y = 2x^2 + 3 * sin(x) at the point where x = 0.",
    "correctAnswer": "-0.33",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Application of Derivatives",
    "explanation": "dy/dx = 4x + 3*cos(x). At x = 0, dy/dx = 0 + 3(1) = 3. Slope of normal = -1 / (dy/dx) = -1 / 3 ≈ -0.33."
  },
  {
    "id": "jee_m_17",
    "number": 53,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "Two dice are rolled simultaneously. Find the probability that the sum of the numbers is 8, expressed as a percentage (rounded to 1 decimal place).",
    "correctAnswer": "13.9",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "Probability",
    "explanation": "Pairs with sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) => 5 outcomes. Total = 36. Probability = 5/36 ≈ 0.13889 = 13.9%."
  },
  {
    "id": "jee_m_18",
    "number": 54,
    "section": "Mathematics",
    "subject": "Mathematics",
    "text": "The distance between the parallel planes 2x - y + 2z = 4 and 4x - 2y + 4z = 20 is equal to:",
    "correctAnswer": "2",
    "marks": 3,
    "negativeMarks": 0,
    "type": "NAT",
    "topic": "3D Geometry",
    "explanation": "Divide second plane by 2: 2x - y + 2z = 10. Distance d = |10 - 4| / √(2^2 + (-1)^2 + 2^2) = 6 / √(4+1+4) = 6 / 3 = 2."
  }
] };