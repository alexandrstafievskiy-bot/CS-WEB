"""
TouchDesigner Example Project Setup
Базовый проект для CS:TEAM интеграции
"""

# ===================================
# АВТОМАТИЧЕСКАЯ НАСТРОЙКА ПРОЕКТА
# ===================================
# Запустите этот скрипт в TouchDesigner Execute DAT
# или скопируйте в Textport по частям

def setupProject():
    """Создает базовую структуру проекта"""
    
    print("🎨 Setting up CS:TEAM TouchDesigner Project...")
    
    # 1. WEBSOCKET SERVER
    ws = op('/project1').create(webSocketDAT, 'webSocket1')
    ws.par.port = 9980
    ws.par.protocol = 'ws'
    ws.par.open = True
    ws.par.autoconnect = True
    print("✅ WebSocket server created (port 9980)")
    
    # 2. PYTHON BRIDGE SCRIPT
    script = op('/project1').create(textDAT, 'bridge_script')
    script.par.extension = 'TouchDesignerBridge'
    print("✅ Bridge script created")
    
    # 3. DATA PROCESSING CONTAINER
    data_container = op('/project1').create(baseCOMP, 'data_processing')
    
    # Stats CHOP
    stats = data_container.create(constantCHOP, 'stats_chop')
    stats.par.name0 = 'kd'
    stats.par.value0 = 1.5
    stats.par.name1 = 'hs'
    stats.par.value1 = 58
    stats.par.name2 = 'adr'
    stats.par.value2 = 85
    print("✅ Stats CHOP created")
    
    # Mouse CHOP
    mouse = data_container.create(constantCHOP, 'mouse_chop')
    mouse.par.name0 = 'x'
    mouse.par.value0 = 0.5
    mouse.par.name1 = 'y'
    mouse.par.value1 = 0.5
    print("✅ Mouse CHOP created")
    
    # Scroll CHOP
    scroll = data_container.create(constantCHOP, 'scroll_chop')
    scroll.par.name0 = 'value'
    scroll.par.value0 = 0
    print("✅ Scroll CHOP created")
    
    # 4. VISUALIZATION CONTAINER
    viz_container = op('/project1').create(baseCOMP, 'visualization')
    
    # Particle System
    createParticleSystem(viz_container)
    
    # Reactive Sphere
    createReactiveSphere(viz_container)
    
    # Text Visualization
    createTextVisualization(viz_container)
    
    print("✅ Visualization elements created")
    
    # 5. OUTPUT SETUP
    output_container = op('/project1').create(baseCOMP, 'output')
    
    # Null TOP for final render
    null_out = output_container.create(nullTOP, 'final_render')
    null_out.par.display = True
    print("✅ Output setup complete")
    
    print("\n🎉 Project setup complete! Configure webSocket callbacks manually.")
    print("\n📝 Next steps:")
    print("1. Copy touchdesigner-bridge.py content to bridge_script")
    print("2. Set webSocket1 callbacks to bridge_script methods")
    print("3. Connect visualization to final_render")
    print("4. Launch website at localhost:3000")


def createParticleSystem(parent):
    """Creates particle system that reacts to player stats"""
    
    particle_geo = parent.create(geometryCOMP, 'particle_system')
    
    # Inside particle_geo
    with particle_geo:
        # Particle SOP
        particle = particle_geo.create(particleSOP, 'particle1')
        particle.par.birthrate = 500
        particle.par.life = 2.0
        particle.par.lifevar = 0.5
        
        # Add color based on stats
        add = particle_geo.create(addSOP, 'add_color')
        add.setInput(0, particle)
        add.par.dcr = "op('/project1/data_processing/stats_chop')['kd'] / 3"
        add.par.dcg = "op('/project1/data_processing/stats_chop')['hs'] / 100"
        add.par.dcb = 0.8
        
        # Render output
        null = particle_geo.create(nullSOP, 'OUT')
        null.setInput(0, add)
        null.render = True
    
    particle_geo.display = True
    particle_geo.render = True
    print("  → Particle system created")


def createReactiveSphere(parent):
    """Creates sphere that morphs with mouse/scroll"""
    
    sphere_geo = parent.create(geometryCOMP, 'reactive_sphere')
    
    with sphere_geo:
        # Base sphere
        sphere = sphere_geo.create(sphereSOP, 'sphere1')
        sphere.par.type = 1  # Polygon
        sphere.par.rows = 64
        sphere.par.cols = 64
        sphere.par.radx = 3
        sphere.par.rady = 3
        sphere.par.radz = 3
        
        # Noise deformation
        noise = sphere_geo.create(noiseSOP, 'noise1')
        noise.setInput(0, sphere)
        noise.par.amp = 0.5
        noise.par.period = 2.0
        noise.par.translatex = "absTime.seconds"
        
        # Mouse influence on amplitude
        noise.par.amp = "op('/project1/data_processing/mouse_chop')['x'] * 2"
        
        # Color by position
        point = sphere_geo.create(pointSOP, 'point1')
        point.setInput(0, noise)
        point.par.colorr = "op('/project1/data_processing/stats_chop')['kd'] / 3"
        point.par.colorg = "op('/project1/data_processing/stats_chop')['hs'] / 100"
        point.par.colorb = 0.8
        
        # Output
        null = sphere_geo.create(nullSOP, 'OUT')
        null.setInput(0, point)
        null.render = True
    
    sphere_geo.display = True
    sphere_geo.render = True
    print("  → Reactive sphere created")


def createTextVisualization(parent):
    """Creates text effect with displacement"""
    
    text_container = parent.create(containerCOMP, 'text_visual')
    
    with text_container:
        # Text TOP
        text = text_container.create(textTOP, 'text1')
        text.par.text = "CS:TEAM"
        text.par.fontsizemenu = 'specify'
        text.par.fontsizex = 200
        text.par.fontsizey = 200
        text.par.alignx = 'center'
        text.par.aligny = 'center'
        text.par.fontcolorr = 0.0
        text.par.fontcolorg = 0.8314
        text.par.fontcolorb = 1.0
        
        # Displace TOP (mouse movement)
        displace = text_container.create(displaceTOP, 'displace1')
        displace.setInput(0, text)
        displace.par.amp = 20
        displace.par.offsetx = "op('/project1/data_processing/mouse_chop')['x']"
        displace.par.offsety = "op('/project1/data_processing/mouse_chop')['y']"
        
        # Feedback for trail effect
        feedback = text_container.create(feedbackTOP, 'feedback1')
        feedback.setInput(0, displace)
        feedback.par.targetop = 'feedback1'
        feedback.par.feedbackamt = 0.92
        
        # Bloom effect
        bloom = text_container.create(bloomTOP, 'bloom1')
        bloom.setInput(0, feedback)
        bloom.par.threshold = 0.5
        bloom.par.intensity = 2.0
        
        # Output
        null = text_container.create(nullTOP, 'OUT')
        null.setInput(0, bloom)
        null.display = True
    
    text_container.display = True
    print("  → Text visualization created")


def setupCallbacks():
    """Setup WebSocket callbacks (manual step required)"""
    
    ws = op('webSocket1')
    bridge = op('bridge_script')
    
    print("\n⚠️  MANUAL STEP REQUIRED:")
    print("Set WebSocket callbacks:")
    print(f"  webSocket1.par.onReceiveText = 'op(\"{bridge.path}\").module.OnWebSocketReceive(data)'")


def createPerformanceMonitor():
    """Creates performance monitoring display"""
    
    # Performance CHOP
    perf = op('/project1').create(performanceCHOP, 'performance1')
    
    # Info CHOP for FPS
    info = op('/project1').create(infoCHOP, 'fps_monitor')
    
    # Text TOP to display stats
    perf_text = op('/project1').create(textTOP, 'perf_display')
    perf_text.par.text = "FPS: op('fps_monitor')['fps']"
    perf_text.par.fontsizex = 40
    perf_text.par.fontcolorr = 0
    perf_text.par.fontcolorg = 1
    perf_text.par.fontcolorb = 0
    
    print("✅ Performance monitor created")


# ===================================
# ADVANCED EXAMPLES
# ===================================

def createAudioReactiveBars():
    """Creates audio reactive bars for stats"""
    
    bars_geo = op('/project1').create(geometryCOMP, 'stat_bars')
    
    with bars_geo:
        # K/D Bar
        kd_bar = bars_geo.create(boxSOP, 'kd_bar')
        kd_bar.par.sizex = "op('/project1/data_processing/stats_chop')['kd']"
        kd_bar.par.sizey = 0.5
        kd_bar.par.sizez = 0.5
        kd_bar.par.ty = 2
        
        # HS% Bar
        hs_bar = bars_geo.create(boxSOP, 'hs_bar')
        hs_bar.par.sizex = "op('/project1/data_processing/stats_chop')['hs'] / 50"
        hs_bar.par.sizey = 0.5
        hs_bar.par.sizez = 0.5
        hs_bar.par.ty = 0
        
        # ADR Bar
        adr_bar = bars_geo.create(boxSOP, 'adr_bar')
        adr_bar.par.sizex = "op('/project1/data_processing/stats_chop')['adr'] / 50"
        adr_bar.par.sizey = 0.5
        adr_bar.par.sizez = 0.5
        adr_bar.par.ty = -2
        
        # Merge all bars
        merge = bars_geo.create(mergeSOP, 'merge1')
        merge.setInput(0, kd_bar)
        merge.setInput(1, hs_bar)
        merge.setInput(2, adr_bar)
        
        # Output
        null = bars_geo.create(nullSOP, 'OUT')
        null.setInput(0, merge)
        null.render = True
    
    print("✅ Stat bars created")


def createDiscordParticleBurst():
    """Creates particle burst effect triggered by Discord animation"""
    
    burst_geo = op('/project1').create(geometryCOMP, 'discord_burst')
    
    with burst_geo:
        # Particle SOP
        particle = burst_geo.create(particleSOP, 'burst_particle')
        particle.par.birthratetype = 1  # Per second
        
        # Trigger from website
        # When website sends 'discord_visible', this triggers
        particle.par.birthrate = "op('/project1/data_processing/discord_trigger')['value'] * 1000"
        particle.par.life = 1.5
        
        # Force SOP (radial explosion)
        force = burst_geo.create(forceSOP, 'radial_force')
        force.setInput(0, particle)
        force.par.forcetype = 4  # Radial
        force.par.amp = 5.0
        
        # Color ramp by age
        color = burst_geo.create(soptoTOP, 'color_ramp')
        color.setInput(0, force)
        
        # Output
        null = burst_geo.create(nullSOP, 'OUT')
        null.setInput(0, force)
        null.render = True
    
    print("✅ Discord burst effect created")


# ===================================
# EXECUTION
# ===================================

if __name__ == '__main__':
    # Uncomment to run auto-setup:
    # setupProject()
    # createPerformanceMonitor()
    # createAudioReactiveBars()
    # createDiscordParticleBurst()
    
    print("\n" + "="*50)
    print("📋 MANUAL SETUP CHECKLIST:")
    print("="*50)
    print("[ ] 1. Run setupProject()")
    print("[ ] 2. Copy touchdesigner-bridge.py to bridge_script")
    print("[ ] 3. Set up WebSocket callbacks")
    print("[ ] 4. Connect visualizations to output")
    print("[ ] 5. Test connection with website")
    print("[ ] 6. Adjust parameters and visuals")
    print("="*50)
    
    # Quick test function
    def testConnection():
        """Test if everything is connected"""
        try:
            ws = op('webSocket1')
            stats = op('/project1/data_processing/stats_chop')
            
            print("\n🧪 Connection Test:")
            print(f"WebSocket active: {ws.par.open.eval()}")
            print(f"Stats CHOP exists: {stats is not None}")
            print(f"Current K/D: {stats['kd'].eval() if stats else 'N/A'}")
            print("✅ Test complete")
        except Exception as e:
            print(f"❌ Test failed: {e}")
    
    print("\nRun testConnection() to verify setup")
