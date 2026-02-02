 let count = 0;

        const countSpan = document.getElementById("count");
        const errorDiv = document.getElementById("error");
        const clearBtn = document.getElementById("clearBtn");

        document.getElementById("incrementBtn").addEventListener("click", () => {
            count++;
            updateUI();
        });

        document.getElementById("decrementBtn").addEventListener("click", () => {
            if (count === 0) {
                errorDiv.style.display = "block";
            } else {
                count--;
                errorDiv.style.display = "none";
                updateUI();
            }
        });

        clearBtn.addEventListener("click", () => {
            count = 0;
            errorDiv.style.display = "none";
            updateUI();
        });

        function updateUI() {
            countSpan.innerText = count;

            if (count === 0) {
                clearBtn.style.display = "none";
            } else {
                clearBtn.style.display = "inline-block";
            }
        }