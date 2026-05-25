(function () {
    'use strict';

    const toast = document.getElementById('security-toast');
    const toastMsg = document.getElementById('toast-message');
    let toastTimeout;

    function showWarning(message) {
        toastMsg.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 1200);
    }

    /* 1. Prevent Right Click with Custom Toast Alert */
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        showWarning("Security Warning: Inspecting element structures is restricted.");
    });

    /* 2. Block Core Copy-Paste and Text Dragging Operations */
    document.addEventListener('copy', function (e) {
        e.preventDefault();
        showWarning("System Protection: Copying source text is disabled.");
    });
    document.addEventListener('cut', function (e) {
        e.preventDefault();
        showWarning("System Protection: Cutting source text is disabled.");
    });
    document.addEventListener('selectstart', function (e) {
        e.preventDefault();
    });
    document.addEventListener('dragstart', function (e) {
        e.preventDefault();
    });

    /* 3. Disable Developer Tools & Inspector Keyboard Shortcuts */
    document.addEventListener('keydown', function (e) {
        // Check for F12 key
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            showWarning("Access Restriction: Developer utilities are locked.");
            return false;
        }
        
        // Check for Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (Inspect/Console/Elements)
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c' || e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) {
            e.preventDefault();
            showWarning("Access Restriction: Inspector elements are locked.");
            return false;
        }

        // Check for Ctrl+U or Ctrl+Shift+U (View Source Code)
        if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.keyCode === 85)) {
            e.preventDefault();
            showWarning("Access Restriction: View Page Source is disabled.");
            return false;
        }

        // Check for Ctrl+S or Cmd+S (Save web asset)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'S' || e.key === 's' || e.keyCode === 83)) {
            e.preventDefault();
            showWarning("Access Restriction: Offline archiving is disabled.");
            return false;
        }

        // Check for Ctrl+P (Print page/PDF save)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'P' || e.key === 'p' || e.keyCode === 80)) {
            e.preventDefault();
            showWarning("Access Restriction: Print capabilities are disabled.");
            return false;
        }
    });

    /* 4. Active Anti-Debugger Loop (Freezes the inspector if somehow opened) */
    function runSecurityCheck() {
        function debuggerTrigger() {
            try {
                (function () {
                    (function check(i) {
                        if (("" + i / i).length !== 1 || i % 20 === 0) {
                            (function () {
                                return true;
                            }.constructor("debugger")());
                        } else {
                            (function () {
                                return false;
                            }.constructor("debugger")());
                        }
                        check(++i);
                    })(0);
                })();
            } catch (err) {}
        }
        setInterval(debuggerTrigger, 200);
    }
    
    // Start active debugging disruption
    runSecurityCheck();

    /* 5. DOM Self-Destruct Protection (MutationObserver) */
    // Wipes out the DOM elements if any of the watermarks or protection wrappers are removed/hidden
    const securityObserver = new MutationObserver(function (mutations) {
        let violated = false;
        const criticalIds = ['security-seal', 'bg-watermark', 'visme-container'];
        
        mutations.forEach(function (mutation) {
            // Check if a critical node was deleted
            if (mutation.removedNodes.length > 0) {
                mutation.removedNodes.forEach(function (node) {
                    if (criticalIds.includes(node.id) || (node.classList && (node.classList.contains('bg-watermark') || node.classList.contains('floating-seal')))) {
                        violated = true;
                    }
                });
            }
            
            // Check if a critical node style has been tampered with (e.g. display:none or opacity:0)
            if (mutation.type === 'attributes' && criticalIds.includes(mutation.target.id)) {
                const style = window.getComputedStyle(mutation.target);
                if (style.display === 'none' || style.opacity === '0' || style.visibility === 'hidden') {
                    violated = true;
                }
            }
        });

        if (violated) {
            triggerSelfDestruct();
        }
    });

    // Start observing changes on the body
    securityObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
    });

    function triggerSelfDestruct() {
        // Wipe the content immediately
        document.body.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: #000000;
                color: #ffffff;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 999999;
                font-family: 'Montserrat', sans-serif;
                text-align: center;
                padding: 20px;
                box-sizing: border-box;
                border: 2px solid #ffffff;
            ">
                <svg style="width: 70px; height: 70px; fill: #ffffff; margin-bottom: 24px;" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
                <h1 style="font-size: 24px; font-weight: 700; letter-spacing: 3px; margin: 0 0 12px 0; text-transform: uppercase;">Security Violation</h1>
                <p style="font-size: 14px; color: #a5a5a5; max-width: 480px; line-height: 1.6; margin: 0;">
                    Code tampering or unauthorized removal of licensed watermarks detected. This session has been terminated by the security kernel of <strong>Gr.Shetty</strong>.
                </p>
            </div>
        `;
        // Trigger an infinite freezing debugger trap
        while (true) {
            debugger;
        }
    }

    /* 6. Console Protection Logging */
    // Periodically clear console and output copyright messages
    setInterval(function() {
        console.clear();
        console.log(
            "%c© Gr.Shetty Security Core",
            "color: #ffffff; font-family: sans-serif; font-size: 20px; font-weight: bold; text-shadow: 0 2px 8px rgba(0,0,0,0.5);"
        );
        console.log(
            "%cProprietary digital asset. Reverse-engineering or copy operations are strictly prohibited by active security algorithms.",
            "color: #a5a5a5; font-family: sans-serif; font-size: 12px;"
        );
    }, 1000);

})();
