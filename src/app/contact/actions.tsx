"use server"

export async function envoyerMessage(formData: FormData) {
    const nom = formData.get("nom");
    const message = formData.get("message")
    console.log("Nouveau message de:", nom);
    console.log("Message :", message);

}