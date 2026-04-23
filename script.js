// ---------------------------------------------------------
// DATA: THEORY TASKS (40)
// ---------------------------------------------------------
const conceptualTasks = [
    // Inheritance (20)
    { type: 'mcq', q: "Which keyword is used to inherit a class in Python?", options: ["extend", "super", "(BaseClass)", "inherit"], correct: 2 },
    { type: 'mcq', q: "What is multiple inheritance?", options: ["Inheriting from two parent classes", "Inheriting from a grand parent", "One parent having many children", "None of these"], correct: 0 },
    { type: 'tf', q: "A subclass can access private members of a parent class in Python.", correct: false },
    { type: 'mcq', q: "What does super() method do?", options: ["Calls the child class constructor", "Calls the parent class constructor/methods", "Creates a new object", "Deletes an object"], correct: 1 },
    { type: 'mcq', q: "In Python, every class inherits from which base class by default?", options: ["Base", "Root", "object", "Main"], correct: 2 },
    { type: 'tf', q: "Python supports multilevel inheritance.", correct: true },
    { type: 'mcq', q: "MRO in Python stands for?", options: ["Method Resolution Order", "Multi-Relation Object", "Main Resource Organizer", "Method Response Object"], correct: 0 },
    { type: 'mcq', q: "Which built-in function checks if an object is an instance of a specific class?", options: ["istype()", "isinstance()", "checkclass()", "verify()"], correct: 1 },
    { type: 'mcq', q: "If Class B inherits from Class A, Class B is called...", options: ["Root class", "Base class", "Derived class", "Primary class"], correct: 2 },
    { type: 'tf', q: "The __init__ method of a parent class is automatically called if the child class defines its own __init__.", correct: false },
    { type: 'mcq', q: "How do you call a parent method 'greet' from a child?", options: ["self.parent.greet()", "super().greet()", "Base.greet()", "parent::greet()"], correct: 1 },
    { type: 'tf', q: "Python allows a class to inherit from more than one class.", correct: true },
    { type: 'mcq', q: "Which inheritance type forms a tree structure?", options: ["Single", "Multiple", "Hierarchical", "Hybrid"], correct: 2 },
    { type: 'fill', q: "The process of a child class providing a different implementation of a parent's method is called method ________.", correct: "overriding" },
    { type: 'mcq', q: "What is the output of 'issubclass(bool, int)'?", options: ["True", "False", "Error", "None"], correct: 0 },
    { type: 'tf', q: "Composition is generally preferred over inheritance for better code flexibility.", correct: true },
    { type: 'mcq', q: "A class that cannot be instantiated and is meant to be inherited is called?", options: ["Final class", "Abstract class", "Static class", "Virtual class"], correct: 1 },
    { type: 'fill', q: "In Python, we use the ________ module to define abstract classes.", correct: "abc" },
    { type: 'mcq', q: "Which dunder method is used to define 'length' behavior in a class?", options: ["__size__", "__count__", "__len__", "__length__"], correct: 2 },
    { type: 'tf', q: "Inheritance creates a 'has-a' relationship.", correct: false },

    // Polymorphism (20)
    { type: 'mcq', q: "What does 'Polymorphism' literally mean?", options: ["Many types", "Many forms", "Many classes", "Many methods"], correct: 1 },
    { type: 'mcq', q: "Which of these is an example of polymorphism in built-in Python?", options: ["The + operator with ints and strings", "The print() function", "List append()", "All of above"], correct: 0 },
    { type: 'tf', q: "Python supports method overloading (multiple methods with same name but different params) natively like Java.", correct: false },
    { type: 'mcq', q: "Duck Typing means:", options: ["If it walks like a duck, it's a duck", "Strict type checking", "Inheriting from Duck class", "Using ducks in code"], correct: 0 },
    { type: 'mcq', q: "Operator Overloading in Python is achieved using...", options: ["Magic methods (Dunder)", "Keywords", "Decorators", "Modules"], correct: 0 },
    { type: 'fill', q: "The '+' operator performs addition on numbers and ________ on strings.", correct: "concatenation" },
    { type: 'tf', q: "Polymorphism helps in achieving a common interface for different data types.", correct: true },
    { type: 'mcq', q: "Which magic method overloads the '*' operator?", options: ["__times__", "__star__", "__mul__", "__multiply__"], correct: 2 },
    { type: 'mcq', q: "Providing a unified way to iterate over different collections (List, Tuple) is an example of?", options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], correct: 1 },
    { type: 'tf', q: "Method overriding is a run-time polymorphism.", correct: true },
    { type: 'mcq', q: "Which of these is NOT a way to achieve polymorphism in Python?", options: ["Method Overriding", "Method Overloading with default arguments", "Duck Typing", "Private Variables"], correct: 3 },
    { type: 'fill', q: "The __str__ method is used for defining a class's ________ representation.", correct: "string" },
    { type: 'mcq', q: "Method resolution order (MRO) is used primarily in...", options: ["Single inheritance", "Encapsulation", "Multiple inheritance", "Recursion"], correct: 2 },
    { type: 'tf', q: "Polymorphism can exist without inheritance.", correct: true },
    { type: 'mcq', q: "How can you simulate method overloading in Python?", options: ["Using *args and **kwargs", "Using @overload decorator alone", "It's impossible", "Writing methods in different modules"], correct: 0 },
    { type: 'fill', q: "Polymorphism allows us to define ________ that can take different types as parameters.", correct: "functions" },
    { type: 'mcq', q: "Which built-in function returns a list of attributes and methods of any object?", options: ["ls()", "list()", "dir()", "help()"], correct: 2 },
    { type: 'tf', q: "Overriding a method in a child class replaces the parent method for the child instance.", correct: true },
    { type: 'mcq', q: "Which magic method allows an object to be called like a function?", options: ["__init__", "__exec__", "__call__", "__run__"], correct: 2 },
    { type: 'fill', q: "When two classes have same method name but different implementation, it's called ________.", correct: "polymorphism" }
];

// ---------------------------------------------------------
// DATA: CODING TASKS (10)
// ---------------------------------------------------------
const codingTasks = [
    { 
        id: 1, 
        title: "Basic Inheritance", 
        desc: "Implement a 'Square' class that inherits from a base 'Rectangle' class. In object-oriented programming, a square is a special type of rectangle where all sides are equal.",
        requirements: [
            "1. Inherit Square from Rectangle.",
            "2. Ensure Square sets both width and height to the same side value using super().",
            "3. Instantiate a Square(5) and print its area (should be 25)."
        ],
        startCode: "class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\n# Inherit Square from Rectangle\nclass Square(Rectangle):\n    def __init__(self, side):\n        # Your code here: use super()\n        pass\n\n# Test your class\ns = Square(5)\nprint(f\"Square area: {s.area()}\")",
        test: "assert issubclass(Square, Rectangle), 'Square must inherit from Rectangle'\ns = Square(10)\nassert s.area() == 100, f'Square area expected 100, got {s.area()}'"
    },
    { 
        id: 2, 
        title: "Method Overriding", 
        desc: "Overriding allows a child class to provide a specific implementation of a method that is already defined in its parent class.",
        requirements: [
            "1. Create a base class 'Employee' with a method 'work()' that prints 'Employee is working'.",
            "2. Create a child class 'Developer' that overrides 'work()' to print 'Developer is writing code'.",
            "3. Create objects of both and call work()."
        ],
        startCode: "class Employee:\n    def work(self):\n        print('Employee is working')\n\n# Create Developer class and override work()\n\n# Test both\ne = Employee()\nd = Developer()\ne.work()\nd.work()",
        test: "assert issubclass(Developer, Employee), 'Developer must inherit from Employee'\nimport io, sys\nout = io.StringIO()\nsys.stdout = out\nDeveloper().work()\nsys.stdout = sys.__stdout__\nassert 'writing code' in out.getvalue().lower(), 'Developer.work() should print about writing code'"
    },
    { 
        id: 3, 
        title: "Using super()", 
        desc: "The super() function is used to give access to methods and properties of a parent or sibling class.",
        requirements: [
            "1. Base class 'Vehicle' handles the 'brand' attribute.",
            "2. Child class 'Car' adds a 'fuel_type' attribute.",
            "3. Use super().__init__(brand) inside Car to initialize parent attributes.",
            "4. Create a Car('Tesla', 'Electric') and print attributes."
        ],
        startCode: "class Vehicle:\n    def __init__(self, brand):\n        self.brand = brand\n\nclass Car(Vehicle):\n    def __init__(self, brand, fuel_type):\n        # Use super() here\n        self.fuel_type = fuel_type\n\n# Create Car and print brand and fuel_type",
        test: "c = Car('Test', 'Gas')\nassert c.brand == 'Test', 'Brand not correctly initialized with super()'\nassert c.fuel_type == 'Gas', 'fuel_type not set'"
    },
    { 
        id: 4, 
        title: "Multiple Inheritance", 
        desc: "Multiple inheritance is a feature where a class can inherit attributes and methods from more than one parent class.",
        requirements: [
            "1. Define class 'Flyer' with fly() method.",
            "2. Define class 'Swimmer' with swim() method.",
            "3. Create 'Duck' inheriting from both Flyer and Swimmer.",
            "4. Prove it by calling duck.fly() and duck.swim()."
        ],
        startCode: "class Flyer:\n    def fly(self): print('Flying high!')\n\nclass Swimmer:\n    def swim(self): print('Swimming deep!')\n\n# Your code for Duck class here\n\nd = Duck()\nd.fly()\nd.swim()",
        test: "assert issubclass(Duck, Flyer) and issubclass(Duck, Swimmer), 'Duck must inherit from both Flyer and Swimmer'"
    },
    { 
        id: 5, 
        title: "Duck Typing", 
        desc: "Duck typing is a concept related to dynamic typing, where the type or the class of an object is less important than the methods it defines.",
        requirements: [
            "1. Create a function 'start_engine(vehicle)' that calls vehicle.engine_start().",
            "2. Pass objects of different classes (Car, Boat) to this single function.",
            "3. Observe focus on behavior over class identity."
        ],
        startCode: "class Car:\n    def engine_start(self): print('Car engine vroom!')\n\nclass Boat:\n    def engine_start(self): print('Boat engine sputter!')\n\ndef start_engine(vehicle):\n    # Call vehicle.engine_start() here\n    pass\n\n# Test with both classes",
        test: "import io, sys\nout = io.StringIO()\nsys.stdout = out\nstart_engine(Car())\nstart_engine(Boat())\nsys.stdout = sys.__stdout__\nassert 'vroom' in out.getvalue().lower() and 'sputter' in out.getvalue().lower(), 'start_engine failed to call engine_start on both types'"
    },
    { 
        id: 6, 
        title: "Operator Overloading", 
        desc: "Operator overloading allows you to define how operators (like +, -, *) behave with your custom objects using magic methods.",
        requirements: [
            "1. Define __add__(self, other) in the Point class.",
            "2. Return a NEW Point object with the sum of x and y coordinates.",
            "3. Test: P1(1,2) + P2(3,4) results in P3(4,6)."
        ],
        startCode: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        # Return new Point\n        pass\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n\np1 = Point(1, 2)\np2 = Point(3, 4)\nprint(p1 + p2)",
        test: "p3 = Point(1,1) + Point(2,2)\nassert p3.x == 3 and p3.y == 3, f'Expected Point(3,3), got ({p3.x}, {p3.y})'"
    },
    { 
        id: 7, 
        title: "Hierarchical Inheritance", 
        desc: "Hierarchical inheritance is where multiple subclasses inherit from a single base class.",
        requirements: [
            "1. Create base class 'Shape' with name attribute.",
            "2. Create 'Circle' and 'Rectangle' inheriting from 'Shape'.",
            "3. Each should print their specific name and inherited shape generic info."
        ],
        startCode: "class Shape:\n    def __init__(self, name):\n        self.name = name\n    def info(self): print(f\"I am a {self.name}\")\n\n# Inherit Circle and Rectangle\n# Test both",
        test: "assert issubclass(Circle, Shape) and issubclass(Rectangle, Shape), 'Both classes must inherit from Shape'"
    },
    { 
        id: 8, 
        title: "Method Resolution Order (MRO)", 
        desc: "MRO is the order in which Python looks for a method in a hierarchy of classes.",
        requirements: [
            "1. Create diamond inheritance: A -> B, A -> C, (B,C) -> D.",
            "2. Add a method 'greet()' in A.",
            "3. Override 'greet()' in B but not in C.",
            "4. Call D().greet() and explain which greeting appears and why using D.mro()."
        ],
        startCode: "class A:\n    def greet(self): print(\"Hello from A\")\n\nclass B(A):\n    def greet(self): print(\"Hello from B\")\n\nclass C(A):\n    pass\n\nclass D(B, C):\n    pass\n\n# Test D().greet() and print(D.mro())",
        test: "assert D.mro()[1] == B, 'MRO expected B as first parent search'"
    },
    { 
        id: 9, 
        title: "Polymorphism with Abstract Base Classes", 
        desc: "Abstract classes ensure that subclasses implement specific methods, creating a formal interface.",
        requirements: [
            "1. Use 'abc' module to create 'AbstractAnimal' with @abstractmethod 'speak'.",
            "2. Inherit Cat and Dog from it.",
            "3. Try to instantiate AbstractAnimal and see what happens (it should fail)."
        ],
        startCode: "from abc import ABC, abstractmethod\n\nclass AbstractAnimal(ABC):\n    @abstractmethod\n    def speak(self):\n        pass\n\n# Inherit Cat and Dog\n# Test instantiation and speaking",
        test: "try: AbstractAnimal(); failed=False\nexcept: failed=True\nassert failed, 'AbstractAnimal should not be instantiable'\nassert issubclass(Cat, AbstractAnimal) and issubclass(Dog, AbstractAnimal), 'Subclasses must inherit from AbstractAnimal'"
    },
    { 
        id: 10, 
        title: "Encapsulation vs Inheritance", 
        desc: "Private members (starting with __) are not directly inherited. This task explores how to handle them.",
        requirements: [
            "1. Base class has __private_val.",
            "2. Try to access it in child.",
            "3. Implement a 'get_private()' method in parent to allow indirect access."
        ],
        startCode: "class Parent:\n    def __init__(self):\n        self.__secret = \"TOP_SECRET\"\n\nclass Child(Parent):\n    def show_secret(self):\n        # This will fail: print(self.__secret)\n        pass\n\n# Fix this by adding a helper method in Parent",
        test: "p = Parent()\nassert hasattr(p, 'get_secret') or any('secret' in d for d in dir(p)), 'Parent should have a way to access secret'"
    }
];

// ---------------------------------------------------------
// LOGIC: COMPILER & UI
// ---------------------------------------------------------
let pyodide;
let editor;

let currentTaskIndex = -1;

async function initPyodide() {
    try {
        pyodide = await loadPyodide();
        document.getElementById('output').innerText = "Python Ready! Select a challenge and click Check Solution.";
    } catch (err) {
        document.getElementById('output').innerText = "Error loading Python: " + err;
    }
}

function initEditor() {
    editor = ace.edit("editor");
    editor.setTheme("ace/theme/tomorrow_night");
    editor.session.setMode("ace/mode/python");
    editor.setOptions({
        fontSize: "14pt",
        showPrintMargin: false,
        enableBasicAutocompletion: true
    });
}

async function runPython() {
    if (!pyodide) return;
    const code = editor.getValue();
    const outputDiv = document.getElementById('output');
    outputDiv.innerText = "Running...";
    outputDiv.style.color = "#0f0";
    
    pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
    `);

    try {
        await pyodide.runPythonAsync(code);
        const out = pyodide.runPython("sys.stdout.getvalue()");
        outputDiv.innerText = out || "(No output)";
    } catch (err) {
        outputDiv.innerText = err;
        outputDiv.style.color = "var(--accent-red)";
    }
}

async function checkSolution() {
    if (!pyodide || currentTaskIndex === -1) {
        alert("Please select a task first!");
        return;
    }
    
    const userCode = editor.getValue();
    const task = codingTasks[currentTaskIndex];
    const outputDiv = document.getElementById('output');
    outputDiv.innerText = "Validating solution...";
    outputDiv.style.color = "var(--secondary)";

    try {
        // Run user code first to define classes/functions
        await pyodide.runPythonAsync(userCode);
        // Then run validation tests
        await pyodide.runPythonAsync(task.test);
        
        outputDiv.innerText = "✅ SUCCESS: All requirements met! Excellent work.";
        outputDiv.style.color = "var(--accent-green)";
        confettiEffect();
    } catch (err) {
        outputDiv.innerText = "❌ ERROR: " + err.message;
        outputDiv.style.color = "var(--accent-red)";
    }
}

function confettiEffect() {
    const output = document.getElementById('output');
    output.style.transform = "scale(1.05)";
    setTimeout(() => output.style.transform = "scale(1)", 200);
}

function loadCodingTask(btn, index) {
    currentTaskIndex = index;
    const task = codingTasks[index];
    document.querySelectorAll('#coding-tasks .option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Update Title and Requirements
    document.getElementById('current-task-title').innerText = `Editing Task: ${task.title}`;
    const reqList = task.requirements.map(r => `<div>${r}</div>`).join('');
    document.getElementById('task-requirements').innerHTML = `
        <p style="margin-bottom:0.5rem; color:var(--secondary); font-weight:bold;">Requirements:</p>
        ${reqList}
    `;
    
    editor.setValue(task.startCode, -1);
}

function resetEditor() {
    editor.setValue("", -1);
    currentTaskIndex = -1;
    document.getElementById('task-requirements').innerHTML = "Select a challenge to see requirements.";
    document.getElementById('current-task-title').innerText = "Code Editor";
}

function renderConceptualTasks() {
    const container = document.getElementById('quiz-container');
    conceptualTasks.forEach((task, index) => {
        const div = document.createElement('div');
        div.className = 'question-item';
        
        let header = `<strong>Task ${index + 1}:</strong> ${task.q}`;
        
        if (task.type === 'mcq') {
            div.innerHTML = `<p>${header}</p><div class="options-grid"></div>`;
            const grid = div.querySelector('.options-grid');
            task.options.forEach((opt, oIdx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = opt;
                btn.onclick = () => {
                    if (oIdx === task.correct) {
                        btn.style.background = 'var(--accent-green)';
                        btn.style.borderColor = 'var(--accent-green)';
                    } else {
                        btn.style.background = 'var(--accent-red)';
                        btn.style.borderColor = 'var(--accent-red)';
                    }
                };
                grid.appendChild(btn);
            });
        } else if (task.type === 'tf') {
            div.innerHTML = `<p>${header}</p>
                <div class="options-grid">
                    <button class="option-btn" onclick="checkTF(this, true, ${task.correct})">True</button>
                    <button class="option-btn" onclick="checkTF(this, false, ${task.correct})">False</button>
                </div>`;
        } else if (task.type === 'fill') {
            div.innerHTML = `<p>${header}</p>
                <div style="margin-top:1rem; display:flex; gap:10px">
                    <input type="text" id="fill-${index}" style="background:rgba(255,255,255,0.05); border:1px solid var(--glass-border); padding:0.5rem; color:white; border-radius:5px;">
                    <button class="option-btn" style="padding:0.5rem 1rem" onclick="checkFill(${index}, '${task.correct}')">Check</button>
                </div>`;
        }
        
        container.appendChild(div);
    });
}

function checkTF(btn, val, correct) {
    if (val === correct) {
        btn.style.background = 'var(--accent-green)';
    } else {
        btn.style.background = 'var(--accent-red)';
    }
}

function checkFill(index, correct) {
    const input = document.getElementById(`fill-${index}`);
    if (input.value.toLowerCase().trim() === correct.toLowerCase()) {
        input.style.borderColor = 'var(--accent-green)';
        input.style.background = 'rgba(34, 197, 94, 0.1)';
    } else {
        input.style.borderColor = 'var(--accent-red)';
        input.style.background = 'rgba(239, 68, 68, 0.1)';
    }
}

function renderCodingLab() {
    const container = document.getElementById('coding-tasks');
    codingTasks.forEach((task, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<strong>Challenge ${task.id}</strong><small>${task.title}</small>`;
        btn.onclick = () => loadCodingTask(btn, index);
        container.appendChild(btn);
    });
}

window.onload = () => {
    initPyodide();
    initEditor();
    renderConceptualTasks();
    renderCodingLab();
};
