/* Lecture files that have pictures of their first pages, so that students see a file before they open it.
 *
 * pages      how many pages the whole file has
 * pictures   how many of them have a picture: materials/previews/<file name>/page-1.webp, page-2.webp, ...
 *
 * tools/build-previews.py makes the pictures and this list. A file without them simply opens.
 */
window.FILE_PREVIEWS = {
  'materials/arch/Arch_Ch01_Book.pdf': {pages: 44, pictures: 3},
  'materials/arch/Arch_Ch03_Book.pdf': {pages: 23, pictures: 3},
  'materials/arch/Arch_Ch04_Book.pdf': {pages: 30, pictures: 3},
  'materials/arch/Arch_Ch05_Book.pdf': {pages: 10, pictures: 3},
  'materials/arch/Arch_Ch07_Book.pdf': {pages: 27, pictures: 3},
  'materials/arch/Arch_Ch14_Book.pdf': {pages: 27, pictures: 3},
  'materials/arch/Arch_Ch20_Book.pdf': {pages: 14, pictures: 3},
  'materials/cg/CG_01_Intro_2024_2025.pdf': {pages: 58, pictures: 3},
  'materials/cg/CG_02_Basic_Concepts_2024_2025.pdf': {pages: 42, pictures: 3},
  'materials/cg/CG_03_Output_Primitives_2024_2025.pdf': {pages: 30, pictures: 3},
  'materials/cg/CG_04_Output_Primitives_Circle.pdf': {pages: 27, pictures: 3},
  'materials/cg/CG_06_2D_Transformations_1.pdf': {pages: 19, pictures: 3},
  'materials/cg/CG_07_2D_Transformations_2.pdf': {pages: 21, pictures: 3},
  'materials/cg/CG_07b_2D_Transformations_3.pdf': {pages: 24, pictures: 3},
  'materials/cg/CG_07c_2D_Transformations_4.pdf': {pages: 28, pictures: 3},
  'materials/cg/CG_07d_2D_Transformations_5.pdf': {pages: 25, pictures: 3},
  'materials/cg/CG_08_2D_Transformations_Numerical_Examples.pdf': {pages: 28, pictures: 3},
  'materials/cg/CG_09_3D_Transformations_1.pdf': {pages: 24, pictures: 3},
  'materials/cg/CG_10_3D_Transformations_2.pdf': {pages: 29, pictures: 3},
  'materials/db/DB_Lec04_05_Ch03_ER_Model.pdf': {pages: 59, pictures: 3},
  'materials/db/DB_Lec07_Ch05_Relational_Model.pptx': {pages: 30, pictures: 1},
  'materials/db/DB_Lec08_Ch07_Relational_Design.pptx': {pages: 39, pictures: 1},
  'materials/ds/DS_Lec01_Introduction.pdf': {pages: 53, pictures: 3},
  'materials/ds/DS_Lec02_Linked_Lists.pdf': {pages: 40, pictures: 3},
  'materials/ds/DS_Lec03_Recursion.pdf': {pages: 41, pictures: 3},
  'materials/ds/DS_Lec04_Stacks.pdf': {pages: 36, pictures: 3},
  'materials/ds/DS_Lec05_Queues_PQ_STL.pdf': {pages: 101, pictures: 3},
  'materials/ds/DS_Lec06_Trees_BST.pdf': {pages: 68, pictures: 3},
  'materials/ds/DS_Lec07_Graphs.pdf': {pages: 34, pictures: 3},
  'materials/ds/DS_Lec08_Searching.pdf': {pages: 25, pictures: 3},
  'materials/ds/DS_Lec09_Sorting.pdf': {pages: 52, pictures: 3},
  'materials/os/OS_Ch01_Introduction.pdf': {pages: 31, pictures: 3},
  'materials/os/OS_Ch02_OS_Structures.pdf': {pages: 24, pictures: 3},
  'materials/os/OS_Ch03_Processes.pdf': {pages: 25, pictures: 3},
  'materials/os/OS_Ch06_CPU_Scheduling.pptx': {pages: 31, pictures: 1},
  'materials/os/OS_Ch07_Synchronization_Deadlocks.pdf': {pages: 40, pictures: 3},
  'materials/rw/RW_Lec01_Report_Writing.pptx': {pages: 33, pictures: 1},
  'materials/rw/RW_Lec02_Report_Writing.pptx': {pages: 38, pictures: 1},
  'materials/rw/RW_Lec03_Report_Writing.pdf': {pages: 8, pictures: 3},
  'materials/rw/RW_Lec04_Report_Writing.pptx': {pages: 84, pictures: 1},
  'materials/rw/RW_Lec05_Report_Writing.pptx': {pages: 23, pictures: 1},
  'materials/rw/RW_Lec06_07_Tables_Figures_Citations.pptx': {pages: 47, pictures: 1}
};
