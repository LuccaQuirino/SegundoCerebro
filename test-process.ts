import { processContent } from './src/services/processor';

async function test() {
  const urls = [
    'https://www.youtube.com/watch?v=fA3FHY-YPNM',
    'https://www.buddyfit.club/blog-es/rutina-semanal-de-ejercicios-en-casa-entrenamiento-equilibrado-para-todo-el-cuerpo'
  ];

  for (const url of urls) {
    console.log(`\n--- Probando URL: ${url} ---`);
    try {
      const result = await processContent(url);
      if (result) {
        console.log('✅ Éxito:', result.title);
      } else {
        console.log('❌ Fallo: El procesador devolvió null');
      }
    } catch (error) {
      console.error('💥 Error Crítico:', error);
    }
  }
}

test();
