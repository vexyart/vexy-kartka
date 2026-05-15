## Objective

"Vexy Kartka" is a collaborative web whiteboard app that allows users to create vector drawings, pixel images, and rich text. It should in particular allow to plug in more specialized editing environments such as custom vector drawing editors, pixel image editors, and rich text editors. The rich text editor stuff should allow using variable fonts, color fonts, and other advanced font features. 

## Prep

1. Add ./reference/ folder to .gitignore

2. Into ./reference/ folder clone: 

- Current dev version of https://github.com/tldraw/tldraw/ into the folder tldraw-dev
- The 'last-good' version of tldr which is v3.15.6 (after that they change the license terms to an unfriendly one) — into the folder tldraw-3
- https://github.com/liveblocks/liveblocks 
- https://github.com/worktile/plait 
- https://github.com/ianstormtaylor/slate 
- https://github.com/worktile/slate-angular 
- https://github.com/plait-board/drawnix 
- https://github.com/plait-board/x-plait
- https://github.com/plait-board/markdown-to-drawnix
- https://github.com/plait-board/react-drawing-tourist

3. Analyze the code in all these cloned repos . 

4. Into ./spec/ folder write a 9-chapter spec for the new project "Vexy Kartka", which should be fork developed off tldraw-3.

- Vexy Kartka must follow the objective stated above. 
- Into ./spec/00-toc.md write a table of contents for the spec, and a TLDR of each of the chapters. 
- Into ./spec/01.md ... ./spec/09.md write the 9 chapters of the spec for the new project "Vexy Kartka". 
- Vexy Kartka must not contain any direct code taken from tldraw-dev. 
- Vexy Kartka must be subject to the "Vexy Kartka License 1.0", a license which 100% conforms with the license of tldraw-3 (which is quite specific), and contains the same permissions and restrictions as tldraw-3, but also in a conformant way makes it clear that the code is not made by the TLDRAW team but instead by the Vexy Kartka team, but also that the trademarks for the original tldraw project/product are protected in the same way.  
- Vexy Kartka may take inspiration from the newer features and improvements in tldraw-dev, but it must not contain any direct code taken from tldraw-dev. 
- Vexy Kartka may contain code from the other cloned repos like plait, x-plain, drawnix and slate, as long as they that code is conformant with our license terms. 
- Vexy Kartka must ensure that the "tldraw watermarks" mentioned in the tldraw-3 license are protected in the same way, even without any backend verification. That is, these watermarks must be "always shown". 

5. Ultrathink and iterate on the spec, until it is complete and ready to be implemented. 

6. Express the spec into an extensive detailed linearized tasklist made from `- [ ]` items.  Write that tasklist into ./TODO.md 
 
7. Write the correct ./LICENSE file for the new project "Vexy Kartka". Write a ./README.md file that explains and describes the project "Vexy Kartka" to humans. Write an ./AGENTS.md file that explains the structure, purpose and contribution style to LLM coding agents. 

## Work 

Start implementing the project "Vexy Kartka" by writing the code for the project. 

Remember, you may directly take code from `tldraw-3`, and then extend and modify it to fit the needs of the project "Vexy Kartka". 
