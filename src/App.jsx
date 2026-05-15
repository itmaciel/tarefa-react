import { useState } from 'react';

function Exercicio1() {
  const [visivel, setVisivel] = useState(false);
  const frases = ["React", "JavaScript", "HTML", "CSS", "Vite", "Node", "Tailwind", "Bootstrap", "Web", "Frontend"];

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '8px' }}>
      <h2>Exercício 1: 10 Strings com tamanhos diferentes</h2>
      <button onClick={() => setVisivel(true)}>Mostrar Strings</button>
      {visivel && (
        <div>
          {frases.map((texto, index) => (
            <p key={index} style={{ fontSize: `${(index + 1) * 3 + 10}px`, margin: '5px 0' }}>
              {texto}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function Exercicio2() {
  const [n, setN] = useState(0);
  const [texto, setTexto] = useState('');
  const [linhas, setLinhas] = useState([]);

  const gerarTabela = () => {
    const novaLista = [];
    for (let i = 1; i <= n; i++) {
      novaLista.push({ indice: i, conteudo: texto });
    }
    setLinhas(novaLista);
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '8px' }}>
      <h2>Exercício 2: Gerador de Tabela Dinâmica</h2>
      <input type="number" placeholder="Número n" onChange={(e) => setN(Number(e.target.value))} style={{ marginRight: '10px' }} />
      <input type="text" placeholder="Texto da linha" onChange={(e) => setTexto(e.target.value)} style={{ marginRight: '10px' }} />
      <button onClick={gerarTabela}>Gerar Tabela</button>

      <table border="1" style={{ marginTop: '10px', width: '100%', maxWidth: '300px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Índice</th>
            <th>Conteúdo</th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((item, index) => (
            <tr key={index}>
              <td style={{ textAlign: 'center' }}>{item.indice}</td>
              <td>{item.conteudo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


function Exercicio3() {
  const [form, setForm] = useState({ nome: '', endereco: '', telefone: '', email: '' });
  const [mensagem, setMensagem] = useState('');

  const verificarCampos = () => {
    if (form.nome && form.endereco && form.telefone && form.email) {
      setMensagem("Sucesso! Todos os campos foram preenchidos.");
    } else {
      setMensagem("Erro: Por favor, preencha todos os campos.");
    }
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '8px' }}>
      <h2>Exercício 3: Validação de Formulário</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '250px' }}>
        <input placeholder="Nome" onChange={(e) => setForm({...form, nome: e.target.value})} />
        <input placeholder="Endereço" onChange={(e) => setForm({...form, endereco: e.target.value})} />
        <input placeholder="Telefone" onChange={(e) => setForm({...form, telefone: e.target.value})} />
        <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} />
        <button onClick={verificarCampos}>Verificar</button>
      </div>
      <p><strong>{mensagem}</strong></p>
    </div>
  );
}


function Exercicio4() {
  const [n, setN] = useState(0);
  const [resultado, setResultado] = useState(null);

  const calcularFibonacci = () => {
    let a = 0, b = 1, temp;
    if (n === 0) return setResultado(0);
    for (let i = 2; i <= n; i++) {
      temp = a + b;
      a = b;
      b = temp;
    }
    setResultado(b);
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '8px' }}>
      <h2>Exercício 4: Calcular o n-ésimo de Fibonacci</h2>
      <input type="number" placeholder="Posição n" onChange={(e) => setN(Number(e.target.value))} style={{ marginRight: '10px' }} />
      <button onClick={calcularFibonacci}>Calcular Fibonacci</button>
      {resultado !== null && <p style={{ marginTop: '10px' }}>O {n}º elemento é: <strong>{resultado}</strong></p>}
    </div>
  );
}

function Exercicio5() {
  const [n, setN] = useState(0);
  const [sequencia, setSequencia] = useState([]);

  const gerarSequencia = () => {
    let lista = [];
    let a = 0, b = 1;
    
    for (let i = 0; i < n; i++) {
      lista.push(a);
      let proximo = a + b;
      a = b;
      b = proximo;
    }
    setSequencia(lista);
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '8px' }}>
      <h2>Exercício 5: Tabela com n elementos de Fibonacci</h2>
      <input type="number" placeholder="Quantidade n" onChange={(e) => setN(Number(e.target.value))} style={{ marginRight: '10px' }} />
      <button onClick={gerarSequencia}>Mostrar Sequência</button>

      <table border="1" style={{ marginTop: '10px', width: '100%', maxWidth: '200px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Posição</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          {sequencia.map((valor, index) => (
            <tr key={index}>
              <td style={{ textAlign: 'center' }}>{index + 1}</td>
              <td style={{ textAlign: 'center' }}>{valor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Lista de Exercícios React</h1>
      <hr style={{ marginBottom: '20px' }} />
      
      <Exercicio1 />
      <Exercicio2 />
      <Exercicio3 />
      <Exercicio4 />
      <Exercicio5 />
    </div>
  );
}