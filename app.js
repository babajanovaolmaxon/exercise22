// Shadow DOM ichida:
shadow.innerHTML = `
    <div class="card">
        <h2><slot name="title">Standart Sarlavha</slot></h2>
        <p><slot>Standart matn</slot></p>
    </div>
`;
