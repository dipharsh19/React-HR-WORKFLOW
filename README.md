# Tredence HR Workflow Designer  
**Built by: Harshadip Bal**

A fully interactive HR Workflow Designer built for the Tredence assignment.  
Users can visually create HR-related workflows using a drag-and-drop editor, configure each step, and simulate the workflow execution with validation.

---

## 📸 Project Screenshot

> The interface includes node types on the left, a drag-and-drop canvas powered by React Flow, a node configuration panel on the right, and a workflow simulation panel.

![Workflow Designer Screenshot](./src/assets/screenshot.png)


---

## 📘 Project Overview

This project is a functional prototype of an HR workflow automation tool that allows users to:

- Drag & drop workflow nodes into a visual canvas  
- Configure each node (Task, Approval, Automated Step, etc.)  
- Connect nodes to form an HR process  
- Validate workflow structure (Start must exist, End required, etc.)  
- Simulate how the workflow runs step-by-step  
- View formatted execution logs with timestamps  

The goal is to provide a simplified real-world workflow engine similar to Zapier, n8n, or enterprise HR automation tools.

---

## ✨ Features

### 🟢 Drag-and-Drop Designer
- Start, Task, Approval, Automated, and End nodes  
- React Flow–based canvas  
- Auto-snap and smooth edges  

### 🔧 Node Configuration Panel
- Unique config UI for each node type  
- Auto-updates labels  
- Metadata support  

### 🔍 Workflow Validation
- Ensures Start node exists  
- Ensures at least one End  
- Prevents Start from having incoming edges  
- Prevents End from having outgoing edges  

### ▶️ Simulation Engine
- Mock workflow execution  
- Timestamped logs  
- Simulated HR steps (task assignment, approval steps, etc.)  

### 🎨 Clean & Color-coded UI
- Each node type styled with distinct colors  
- Minimal, clean layout  

---

## 🧰 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **React (Vite)** | Frontend framework |
| **React Flow** | Canvas & drag-drop workflow builder |
| **JavaScript (ES6+)** | Logic and component state |
| **CSS** | Basic styling |
| **Mock API Layer** | Simulation & automated actions |

---

## 🚀 How to Run Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/tredence-hr-workflow.git
cd tredence-hr-workflow
