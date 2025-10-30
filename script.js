document.getElementById('buscar').addEventListener('click', async () => {
    const cep = document.getElementById('cep').value.trim();
    if (cep.length !== 8) {
      alert('Digite um CEP válido com 8 dígitos!');
      return;
    }
    try {
      const viaCepResponse = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const viaCepData = await viaCepResponse.json();
      if (viaCepData.erro) {
        document.getElementById('endereco').innerHTML = `<p>CEP não encontrado!</p>`;
        return;
      }
      const cidade = viaCepData.localidade;
      const estado = viaCepData.uf;
      document.getElementById('endereco').innerHTML = `
        <h3>Endereço Encontrado:</h3>
        <p>${viaCepData.logradouro}, ${viaCepData.bairro} - ${cidade}/${estado}</p>
      `;
      const apiKey = 'c70a531359a9c12fdf6ca3613cfe9734'; 
      const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade},BR&appid=${apiKey}&units=metric&lang=pt_br`);
      const weatherData = await weatherResponse.json();
  
      if (weatherData.cod !== 200) {
        document.getElementById('clima').innerHTML = `<p>Não foi possível obter o clima.</p>`;
        return;
      }
      document.getElementById('clima').innerHTML = `
        <h3>Clima em ${cidade}:</h3>
        <p>${weatherData.weather[0].description}</p>
        <p>Temperatura: ${weatherData.main.temp} °C</p>
        <p>Sensação térmica: ${weatherData.main.feels_like} °C</p>
        <p>Umidade: ${weatherData.main.humidity}%</p>
      `;
    } catch (error) {
      console.error(error);
      document.getElementById('clima').innerHTML = `<p>Erro ao buscar dados.</p>`;
    }
  });
  