import { expect } from '@playwright/test';

/** Monta os dados de uma conta nova, com e-mail único a cada execução */
export function novaConta() {
  const unico = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    name: 'Maiara QA',
    email: `qa.bdd.${unico}@teste.com.br`,
    password: 'Senha@123',
    title: 'Mrs',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1990',
    firstname: 'Maiara',
    lastname: 'Motta',
    company: 'QA',
    address1: 'Rua das Flores, 100',
    address2: '',
    country: 'India',
    zipcode: '88801000',
    state: 'Santa Catarina',
    city: 'Criciuma',
    mobile_number: '48999990000',
  };
}

/**
 * Cria a conta pela API (pré-condição rápida, sem passar pela tela de cadastro).
 * @param {import('@playwright/test').APIRequestContext} api
 */
export async function criarConta(api, conta = novaConta()) {
  const resposta = await api.post('/api/createAccount', { form: conta });
  const corpo = await resposta.json();
  expect(corpo).toEqual({ responseCode: 201, message: 'User created!' });
  return conta;
}

/** Apaga a conta no fim do cenário, para não deixar dados de teste no site */
export async function apagarConta(api, { email, password }) {
  const resposta = await api.delete('/api/deleteAccount', { form: { email, password } });
  const corpo = await resposta.json();
  expect(corpo.responseCode).toBe(200);
}
