export const passwordError =
  "Le mot de passe doit contenir entre 8 et 20 caractères, avec au moins une majuscule, une minuscule, un chiffre et un caractère spécial (#?!@$%^&*-)";
export const requieredFieldError = "Ce champ est requis";
export function updateMessage(value: string) {
  return `${value} a bien été mise à jour !`;
}
