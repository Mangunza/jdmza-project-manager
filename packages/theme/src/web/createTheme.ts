/**
 * ============================================================
 * CREATE THEME
 * ============================================================
 *
 * Cria um objeto de tema para utilização pelas aplicações.
 *
 * Esta primeira versão é simples e serve como ponto central
 * para os tokens do @jm/theme.
 *
 * Os tokens podem posteriormente crescer sem alterar a API
 * pública utilizada pelas aplicações.
 */

import { colors } from "../tokens/colors";
import { spacing } from "../tokens/spacing";
import { radius } from "../tokens/radius";

/**
 * Estrutura pública do tema.
 */
export const createTheme = () => {
  return {
    colors,
    spacing,
    radius,
  };
};