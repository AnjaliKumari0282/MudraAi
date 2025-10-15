document.addEventListener('DOMContentLoaded', async () => {
    const quizLoading = document.getElementById('quizLoading');
    const quizContainer = document.getElementById('quizContainer');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizForm = document.getElementById('quizForm');
    const quizResult = document.getElementById('quizResult');

    let currentQuiz = null;

    try {
        currentQuiz = await getTodaysQuiz();
        quizLoading.style.display = 'none';
        quizContainer.style.display = 'block';

        quizQuestion.textContent = currentQuiz.question;

        const options = currentQuiz.options || [
            currentQuiz.option_a,
            currentQuiz.option_b,
            currentQuiz.option_c,
            currentQuiz.option_d
        ];

        quizOptions.innerHTML = options.map((option, index) => `
            <div class="quiz-option">
                <input type="radio" name="answer" id="option${index}" value="${option}" required>
                <label for="option${index}">${option}</label>
            </div>
        `).join('');
    } catch (error) {
        quizLoading.innerHTML = `
            <div class="alert alert-danger">Failed to load quiz. Please try again later.</div>
        `;
    }

    quizForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const selectedAnswer = document.querySelector('input[name="answer"]:checked');
        if (!selectedAnswer) return;

        const submitBtnText = document.getElementById('submitBtnText');
        const submitSpinner = document.getElementById('submitSpinner');

        submitBtnText.textContent = 'Checking...';
        submitSpinner.classList.remove('d-none');

        try {
            const result = await submitQuizAnswer(currentQuiz.id, selectedAnswer.value);

            quizContainer.style.display = 'none';
            quizResult.style.display = 'block';

            const resultIcon = document.getElementById('resultIcon');
            const resultTitle = document.getElementById('resultTitle');
            const resultMessage = document.getElementById('resultMessage');

            if (result.correct) {
                resultIcon.textContent = '🎉';
                resultTitle.textContent = 'Correct!';
                resultMessage.textContent = result.message || 'Great job! You got it right.';
            } else {
                resultIcon.textContent = '❌';
                resultTitle.textContent = 'Incorrect';
                resultMessage.textContent = result.message || `The correct answer was: ${result.correct_answer}`;
            }

            quizResult.scrollIntoView({ behavior: 'smooth' });
        } catch (error) {
            alert('Failed to submit answer. Please try again.');
            console.error(error);
        } finally {
            submitBtnText.textContent = 'Submit Answer';
            submitSpinner.classList.add('d-none');
        }
    });
});
