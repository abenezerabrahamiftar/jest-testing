import { validatePassword } from './passwordValidator';

describe('Password Validator', () => {
  
  // VOORBEELD - Deze test is al ingevuld
  test('VOORBEELD: geldig wachtwoord geeft isValid true', () => {
    const result = validatePassword('Welkom123');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  test('te kort wachtwoord geeft error', () => {
    const result = validatePassword('Test1'); // Test een wachtwoord korter dan 8 tekens
    expect(result.isValid).toBe(false); // Checkt of isValid false is
    expect(result.errors).toContain('Minimaal 8 karakters'); // Checkt of deze fout in de lijst staat
  });

  test('wachtwoord zonder nummer geeft error', () => {
    const result = validatePassword('Welkomtestje'); // Test een wachtwoord zonder cijfer
    expect(result.isValid).toBe(false); // Checkt of isValid false is
    expect(result.errors).toContain('Moet minimaal 1 nummer bevatten'); // Checkt de foutmelding
  });

  test('wachtwoord zonder hoofdletter geeft error', () => {
    const result = validatePassword('welkom123'); // Test een wachtwoord zonder hoofdletter
    expect(result.isValid).toBe(false); // Checkt of isValid false is
    expect(result.errors).toContain('Moet minimaal 1 hoofdletter bevatten'); // Checkt de foutmelding
  });

  test('errors array bevat juiste foutmeldingen', () => {
    const result = validatePassword('test'); // Te kort, geen nummer én geen hoofdletter
    expect(result.isValid).toBe(false); // Checkt of het wachtwoord ongeldig is
    expect(result.errors).toContain('Minimaal 8 karakters'); // Checkt fout 1
    expect(result.errors).toContain('Moet minimaal 1 nummer bevatten'); // Checkt fout 2
    expect(result.errors).toContain('Moet minimaal 1 hoofdletter bevatten'); // Checkt fout 3
  });

});
