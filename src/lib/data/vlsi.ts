import type { Project } from "@/lib/types";

export const vlsiProjects: Project[] = [
  {
    slug: "low-power-alu-design",
    title: "Low Power ALU Design using CMOS",
    category: "vlsi",
    tagline: "Power-optimized Arithmetic Logic Unit implemented and simulated at gate level",
    description:
      "Design and simulation of a low-power Arithmetic Logic Unit using CMOS logic, with power and timing analysis compared against a conventional design.",
    techStack: ["Verilog HDL", "Xilinx Vivado", "ModelSim", "CMOS Design"],
    difficulty: "Intermediate",
    features: [
      "RTL design of ALU with multiple operations",
      "Power optimization techniques applied and compared",
      "Functional simulation with test benches",
      "Synthesis report with area/power/timing metrics",
      "Full project report and waveform screenshots",
    ],
  },
  {
    slug: "8-bit-risc-processor",
    title: "8-bit RISC Processor Design",
    category: "vlsi",
    tagline: "Custom instruction-set RISC CPU core designed and simulated in Verilog",
    description:
      "Design of a simplified 8-bit RISC processor core including ALU, register file, and control unit, implemented in Verilog HDL and verified through simulation.",
    techStack: ["Verilog HDL", "Xilinx Vivado", "ModelSim"],
    difficulty: "Advanced",
    features: [
      "Custom instruction set architecture (ISA)",
      "Datapath and control unit design",
      "Test bench with sample assembly programs",
      "Simulation waveforms and functional verification",
      "Detailed architecture report",
    ],
  },
  {
    slug: "fpga-based-traffic-light-controller",
    title: "FPGA-Based Traffic Light Controller",
    category: "vlsi",
    tagline: "Finite state machine controller for a traffic signal, implemented on FPGA",
    description:
      "A finite state machine-based traffic light controller designed in Verilog and implemented on an FPGA development board, with configurable timing sequences.",
    techStack: ["Verilog HDL", "FPGA (Basys/Nexys)", "Xilinx Vivado"],
    difficulty: "Beginner",
    features: [
      "FSM-based signal sequencing logic",
      "FPGA implementation with LED output demo",
      "Configurable timing parameters",
      "Simulation test bench included",
      "Report with state diagrams",
    ],
  },
  {
    slug: "uart-communication-module",
    title: "UART Communication Module Design",
    category: "vlsi",
    tagline: "Serial UART transmitter/receiver core designed and verified in Verilog",
    description:
      "Design and verification of a UART (Universal Asynchronous Receiver/Transmitter) module supporting configurable baud rates, for serial data communication between digital systems.",
    techStack: ["Verilog HDL", "ModelSim", "FPGA"],
    difficulty: "Intermediate",
    features: [
      "Configurable baud rate transmitter and receiver",
      "Parity and framing error detection",
      "Test bench simulating full-duplex communication",
      "FPGA implementation guide",
      "Report with timing diagrams",
    ],
  },
  {
    slug: "vending-machine-fsm-verilog",
    title: "Vending Machine Controller (FSM in Verilog)",
    category: "vlsi",
    tagline: "Classic finite state machine design exercise implemented and simulated",
    description:
      "A digital vending machine controller modeled as a finite state machine, handling coin input, product selection and change return logic, implemented in Verilog.",
    techStack: ["Verilog HDL", "ModelSim", "Xilinx Vivado"],
    difficulty: "Beginner",
    features: [
      "Complete FSM design with state diagram",
      "Coin/product/change logic implemented",
      "Test bench covering all input scenarios",
      "Simulation waveform analysis",
      "Report suitable for digital design coursework",
    ],
  },
  {
    slug: "memory-controller-design",
    title: "SRAM Memory Controller Design",
    category: "vlsi",
    tagline: "Read/write memory controller core designed and verified at RTL level",
    description:
      "RTL design of an SRAM memory controller handling read/write operations, address decoding and timing control, verified with a comprehensive simulation test bench.",
    techStack: ["Verilog HDL", "ModelSim", "Xilinx Vivado"],
    difficulty: "Intermediate",
    features: [
      "Read/write control logic with address decoding",
      "Timing diagrams for read and write cycles",
      "Self-checking test bench",
      "Synthesis and area/timing report",
      "Full documentation",
    ],
  },
  {
    slug: "digital-clock-fpga",
    title: "Digital Clock with Alarm on FPGA",
    category: "vlsi",
    tagline: "Real-time digital clock and alarm system implemented on an FPGA board",
    description:
      "A digital clock with hours/minutes/seconds display and alarm functionality, designed in Verilog and implemented on an FPGA board with seven-segment display output.",
    techStack: ["Verilog HDL", "FPGA (Basys/Nexys)", "Xilinx Vivado"],
    difficulty: "Beginner",
    features: [
      "Real-time counting logic with seven-segment display",
      "Configurable alarm setting mechanism",
      "Debounced push-button inputs",
      "Simulation and on-board demo instructions",
      "Report with block diagrams",
    ],
  },
  {
    slug: "pipelined-adder-design",
    title: "Pipelined Adder Architecture for High-Speed Arithmetic",
    category: "vlsi",
    tagline: "Comparative study and RTL implementation of pipelined vs. ripple-carry adders",
    description:
      "Design and comparison of pipelined adder architectures against traditional ripple-carry adders, analyzing speed and area trade-offs through RTL simulation and synthesis.",
    techStack: ["Verilog HDL", "Xilinx Vivado", "ModelSim"],
    difficulty: "Advanced",
    features: [
      "Multiple adder architectures implemented",
      "Pipeline stages with timing analysis",
      "Comparative synthesis report (area/speed)",
      "Test benches for functional verification",
      "In-depth technical report",
    ],
  },
];
