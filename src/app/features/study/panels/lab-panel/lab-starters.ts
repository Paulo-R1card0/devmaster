import { CodeFiles } from '../../../../core/models/exercise.model';
import { dedent as c } from '../../../../core/data/lessons/helpers';

const HTML = c(`
  <h1>Laboratório DevMaster</h1>
  <p>Edite este código e veja o resultado ao lado.</p>
  <ul>
    <li>HTML define a estrutura</li>
    <li>CSS define a aparência</li>
    <li>JavaScript define o comportamento</li>
  </ul>
`);

const CSS = c(`
  body {
    font-family: system-ui, sans-serif;
    margin: 24px;
    color: #101a2c;
  }

  h1 {
    color: #2563eb;
  }
`);

const JS_HTML = c(`
  <h1>Laboratório DevMaster</h1>
  <button type="button" id="botao">Clique aqui</button>
  <p id="saida">O botão ainda não foi clicado.</p>
`);

const JS = c(`
  const botao = document.querySelector("#botao");
  const saida = document.querySelector("#saida");
  let cliques = 0;

  botao.addEventListener("click", () => {
    cliques++;
    saida.textContent = \`Cliques: \${cliques}\`;
    console.log("Clique número", cliques);
  });
`);

/** Código inicial do laboratório, conforme a tecnologia do curso. */
export function labStarter(courseSlug: string): CodeFiles {
  if (courseSlug.startsWith('javascript')) return { html: JS_HTML, css: CSS, javascript: JS };
  if (courseSlug.startsWith('css')) return { html: HTML, css: CSS, javascript: '' };
  return { html: HTML, css: '', javascript: '' };
}
