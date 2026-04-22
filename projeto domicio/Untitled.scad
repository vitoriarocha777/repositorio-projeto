// ==== PARÂMETROS ====
diametro_corpo = 50; 
comprimento_corpo = 80;
raio_curva = 6; 

espessura = 2.5;
diametro_lente = 14;

diametro_suporte = 22;
altura_suporte = 35;
folga = 0.4;
angulo = 15;

diametro_furo_cabo = 10;

// ==== PERFIL ====
module perfil_quadrado(tamanho, r) {
    offset(r = r) square(tamanho - 2*r, center = true);
}

// ==== CAIXA PRINCIPAL ====
module caixa() {
    difference() {
        // externo
        linear_extrude(height = comprimento_corpo)
            perfil_quadrado(diametro_corpo, raio_curva);

        // interno (oco)
        translate([0, 0, espessura])
            linear_extrude(height = comprimento_corpo)
                perfil_quadrado(diametro_corpo - espessura*2, raio_curva);

        // furo da lente (frente)
        translate([0, 0, -1])
            cylinder(h = espessura + 2, d = diametro_lente);

        // furo do cabo (traseira)
        translate([0, 0, comprimento_corpo - 5])
            cylinder(h = 10, d = diametro_furo_cabo);
    }
}

// ==== TAMPA FRONTAL ====
module tampa_frontal() {
    difference() {
        linear_extrude(height = espessura*2)
            perfil_quadrado(diametro_corpo, raio_curva);

        // encaixe interno
        translate([0, 0, -0.1])
            linear_extrude(height = espessura*2 + 0.2)
                perfil_quadrado(diametro_corpo - espessura*2 - folga, raio_curva);

        // furo lente
        translate([0,0,-1])
            cylinder(h = espessura*2 + 2, d = diametro_lente);
    }
}

// ==== SUPORTE INTERNO DA CÂMERA ====
module suporte_interno() {
    translate([0, 0, 20])
        difference() {
            cylinder(h = 5, d = 25);

            // furo central (parafuso padrão câmera)
            cylinder(h = 10, d = 6);
        }
}

// ==== JUNTA SUPERIOR ====
module junta_superior() {
    rotate([angulo, 0, 0]) 
    translate([0, 0, -altura_suporte]) {

        difference() {
            union() {
                cylinder(h = altura_suporte, d = diametro_suporte);
                translate([0,0,altura_suporte/2])
                    sphere(d = diametro_suporte);
            }

            rotate([0, 90, 0])
                cylinder(h = diametro_suporte + 4, d = 5.5, center = true);
        }
    }
}

// ==== BASE ====
module base() {
    rotate([angulo, 0, 0]) 
    translate([0, 0, -altura_suporte]) {

        difference() {
            union() {
                translate([0, 0, -12])
                    cylinder(h = 5, d = diametro_suporte + 25);

                for(i = [-1, 1]) {
                    translate([i * (diametro_suporte/2 + 3), 0, -5])
                        cube([6, diametro_suporte + 2, 12], center = true);
                }
            }

            rotate([0, 90, 0])
                cylinder(h = 60, d = 5.5, center = true);

            for (a = [0, 120, 240]) {
                rotate([0,0,a])
                    translate([18, 0, -14])
                        cylinder(h = 10, d = 3.2);
            }
        }
    }
}

// ==== MONTAGEM ====
union() {
    caixa();
    translate([0,0,0]) tampa_frontal();
    suporte_interno();
    junta_superior();
    base();
}