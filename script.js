  /*
        ይሄ code ስሜቴን ነክቶኛል። ስለ ጊዜ አንዳች ነገር እኔ ላይ ፈጥሯል።
        ይሄንን code ሳይ run ሲያደረግ ደስ ቢለኝም ጊዜው እየጨመረ እንደሆነ ስለሚነግረኝ ግን አናዶኛል።
        ብቻ ወድጀዋለሁ

        v0.0.0 ሐምሌ 7 2017 ዓም
        v0.0.1 ነሐሴ 19 2017 ዓም
        v1.0.0 ነሐሴ 23 2017 ዓም
        #እውነቴን ነው
        */

        function calculateElapsed() {
            /* የተወለድሁት በec: 1992-10-20  ነው የ24 ሰዓት ሞድ እጠቀማለሁ 

            የ24 ሰዓት ሞድ መጠቀም አለብኝ ከዚያም በጣም እንዲመች ወደ gc እቀይረወዋሁ:: ነገር ግን ለደህንነት ከቀንና ከወር ላይ ከእውነታው ያልራቀ መዘባረቅ እፈጥራለሁ።
            
            የተወለድሁት በec: 1992-9-29
            */

            const startDate = new Date("2000-05-28T20:45:35"); 
            
            const now = new Date();
            let diff = now - startDate;

            let years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.2425));
            diff -= years * (1000 * 60 * 60 * 24 * 365.2425);

            let months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44));
            diff -= months * (1000 * 60 * 60 * 24 * 30.44);

            let days = Math.floor(diff / (1000 * 60 * 60 * 24));
            diff -= days * (1000 * 60 * 60 * 24);

            let hours = Math.floor(diff / (1000 * 60 * 60));
            diff -= hours * (1000 * 60 * 60);

            let minutes = Math.floor(diff / (1000 * 60));
            diff -= minutes * (1000 * 60);

            let seconds = Math.floor(diff / 1000);

            // Add animation to number changes
            animateValue("years", parseInt(document.getElementById("years").textContent) || 0, years, 1000);
            animateValue("months", parseInt(document.getElementById("months").textContent) || 0, months, 1000);
            animateValue("days", parseInt(document.getElementById("days").textContent) || 0, days, 1000);
            animateValue("hours", parseInt(document.getElementById("hours").textContent) || 0, hours, 1000);
            animateValue("minutes", parseInt(document.getElementById("minutes").textContent) || 0, minutes, 1000);
            animateValue("seconds", parseInt(document.getElementById("seconds").textContent) || 0, seconds, 1000);
        }

        function animateValue(id, start, end, duration) {
            if (start === end) return;
            
            let range = end - start;
            let current = start;
            let increment = end > start ? 1 : -1;
            let stepTime = Math.abs(Math.floor(duration / range));
            let obj = document.getElementById(id);
            
            let timer = setInterval(function() {
                current += increment;
                obj.textContent = current;
                
                if (current == end) {
                    clearInterval(timer);
                }
            }, stepTime);
        }

        // መጀመሪያ ላይ ይሰላ
        calculateElapsed();

        // በየሰከንዱ ይታደስ
        setInterval(calculateElapsed, 1000);