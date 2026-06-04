export async function saveDataOnServer(levels) {
  try {
    const response = await fetch('http://localhost:3000/saveDataEndpoint', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ levels }),
    });

    if (response.ok) {
      console.log('Dane zostały pomyślnie zapisane na serwerze');
      return true;
    } else {
      console.error('Błąd przesyłu');
      return false;
    }
  } catch (error) {
    console.error('Error:', error);
    return false;
  }
}
