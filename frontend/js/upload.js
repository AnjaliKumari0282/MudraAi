document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    const imageInput = document.getElementById('imageInput');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');
    const predictBtn = document.getElementById('predictBtn');
    const changeImageBtn = document.getElementById('changeImageBtn');
    const resultCard = document.getElementById('resultCard');

    let selectedFile = null;

    uploadZone.addEventListener('click', () => {
        imageInput.click();
    });

    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--deep-purple)';
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = 'var(--saffron)';
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--saffron)';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    changeImageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        imageInput.click();
    });

    function handleFileSelect(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        selectedFile = file;
        const reader = new FileReader();

        reader.onload = (e) => {
            previewImage.src = e.target.result;
            uploadPlaceholder.style.display = 'none';
            uploadPreview.style.display = 'block';
            predictBtn.disabled = false;
            resultCard.style.display = 'none';
        };

        reader.readAsDataURL(file);
    }

    predictBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        const btnText = document.getElementById('predictBtnText');
        const spinner = document.getElementById('predictSpinner');

        btnText.textContent = 'Identifying...';
        spinner.classList.remove('d-none');
        predictBtn.disabled = true;

        try {
            const result = await predictMudra(selectedFile);

            document.getElementById('mudraName').textContent = result.mudra_name || result.prediction;
            document.getElementById('confidenceValue').textContent =
                `${Math.round((result.confidence || 0) * 100)}%`;
            document.getElementById('mudraDescription').textContent =
                result.description || result.meaning || 'No description available.';

            resultCard.style.display = 'block';
            resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            const addToFavoritesBtn = document.getElementById('addToFavoritesBtn');
            addToFavoritesBtn.onclick = async () => {
                if (!isAuthenticated()) {
                    alert('Please login to save favorites');
                    window.location.href = 'login.html';
                    return;
                }

                try {
                    await addFavorite(
                        result.mudra_name || result.prediction,
                        result.description || result.meaning
                    );
                    alert('Added to favorites!');
                } catch (error) {
                    alert('Failed to add to favorites');
                }
            };
        } catch (error) {
            alert('Prediction failed. Please try again.');
            console.error(error);
        } finally {
            btnText.textContent = 'Identify Mudra';
            spinner.classList.add('d-none');
            predictBtn.disabled = false;
        }
    });
});
