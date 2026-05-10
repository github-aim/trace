# graph_viewer edited copy.py
#working entry, need to check gpt conversation, for what certain thing do

print("test") # import
import json #import ; 1 ; Purpose: to use JSON FILES 
import tkinter as tk #IMPORT2 ; Purpose: enables use of "widgets in UI"
from tkinter import ttk #IMPORT3 #QUESTION is this really required ??
from pathlib import Path #IMPORT4 ; Purpose: Enables use of other files
from collections import defaultdict #IMPORT5 ; Purpose: unknown 
import math #IMPORT6 ; Purpose: Enables Math Funtions

NODE_WIDTH = 140 # DATA ; Definition ; used in 
NODE_HEIGHT = 40 #DATA ; Deinition ; used in  
PADDING = 50 #DATA ; Definition ; used in 

# ---------- MAIN ----------
def main(): #FUNCTION1 ; Purpose : START POINT, builds graph data, makes graphviewer class, 
    JSON_PATH = "outputs/repo_edges.json" #DATA ; Defines: path to JSON raw data ; used in funtion call load edges in main 
    edges = load_edges(JSON_PATH) #CALL, LINKS to FUNCTION2 , Defines hash map for edges??
    nodes, outgoing = build_graph(edges) #CALL, LINKS to FUNCTION3 , Defines hash map for nodes and outgoing??

    root = tk.Tk() #CALL, links to IMPORT2 ; working 
    app = GraphViewer(root, nodes, outgoing)#CALL, LINKS to CLASS1
    root.mainloop()

def load_edges(path): #FUNCTION2 ; Purpose: 
    with open(path, "r") as f: #
        return json.load(f)
    
def build_graph(edges): #FUNCTION3 ; Purpose: 


def extract_files(path):



