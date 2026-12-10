(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("PyCat precisa executar no modo unsandboxed.");
    }

    class PyCat {
        constructor() {
            this.pyodide = null;
            this.loading = false;
            this.output = "";
        }

        getInfo() {
            return {
                id: "pycat",
                name: "PyCat 🐱",
                color1: "#3776AB",
                color2: "#285580",
                blocks: [
                    {
                        opcode: "initialize",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "initialize Python"
                    },
                    {
                        opcode: "execute",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "run Python [CODE]",
                        arguments: {
                            CODE: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'print("Hello PyCat!")'
                            }
                        }
                    },
                    {
                        opcode: "getOutput",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "Python output"
                    },
                    {
                        opcode: "getVersion",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "Python version"
                    },
                    {
                        opcode: "isReady",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "Python initialized?"
                    }
                ]
            };
        }

        async initialize() {
            if (this.pyodide || this.loading) return;

            this.loading = true;

            try {
                if (!window.loadPyodide) {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement("script");
                        script.src =
                            "https://cdn.jsdelivr.net/pyodide/v0.29.2/full/pyodide.js";

                        script.onload = resolve;
                        script.onerror = reject;

                        document.head.appendChild(script);
                    });
                }

                this.pyodide = await window.loadPyodide();

                this.pyodide.setStdout({
                    batched: (text) => {
                        this.output += text + "\n";
                    }
                });

                this.output = "PyCat initialized successfully!";
            } catch (error) {
                this.output = "PyCat Error: " + error.message;
            } finally {
                this.loading = false;
            }
        }

        async execute(args) {
            if (!this.pyodide) {
                this.output = "Initialize Python first!";
                return;
            }

            this.output = "";

            try {
                await this.pyodide.runPythonAsync(args.CODE);
            } catch (error) {
                this.output = "Python Error: " + error.message;
            }
        }

        getOutput() {
            return this.output;
        }

        getVersion() {
            if (!this.pyodide) return "Not initialized";

            return this.pyodide.runPython("import sys; sys.version");
        }

        isReady() {
            return this.pyodide !== null;
        }
    }

    Scratch.extensions.register(new PyCat());
})(Scratch);
