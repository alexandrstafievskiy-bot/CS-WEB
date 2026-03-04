"""
TouchDesigner WebSocket Bridge
Поместите этот скрипт в DAT > textDAT в TouchDesigner
Создайте webSocketDAT для коммуникации с веб-сайтом
"""

import json

class TouchDesignerBridge:
    """
    Connects TouchDesigner with CS:TEAM website
    Real-time data synchronization
    """
    
    def __init__(self, ownerComp):
        self.ownerComp = ownerComp
        self.WebSocket = op('webSocket1')  # Имя вашего webSocketDAT
        
        # Player stats cache
        self.playerStats = {
            'player1': {'kd': 1.5, 'hs': 58, 'adr': 85},
            'player2': {'kd': 1.8, 'hs': 62, 'adr': 92},
            'player3': {'kd': 1.3, 'hs': 55, 'adr': 78},
            'player4': {'kd': 2.1, 'hs': 68, 'adr': 98}
        }
        
        print("🎨 TouchDesigner Bridge initialized")
    
    def OnWebSocketReceive(self, message):
        """
        Callback when receiving data from website
        В TouchDesigner: установите этот метод в webSocketDAT callbacks
        """
        try:
            data = json.loads(message)
            
            if data['type'] == 'player_stats':
                self.updatePlayerStats(data['stats'])
            
            elif data['type'] == 'mouse_position':
                self.updateMousePosition(data['x'], data['y'])
            
            elif data['type'] == 'scroll_position':
                self.updateScrollPosition(data['scroll'])
            
            elif data['type'] == 'section_visible':
                self.triggerSectionEffect(data['section'])
                
        except Exception as e:
            print(f"Error processing message: {e}")
    
    def updatePlayerStats(self, stats):
        """Update player statistics in TouchDesigner"""
        self.playerStats = stats
        
        # Обновляем CHOP values
        op('stats_chop')['kd'] = stats.get('kd', 0)
        op('stats_chop')['hs'] = stats.get('hs', 0)
        op('stats_chop')['adr'] = stats.get('adr', 0)
        
        print(f"📊 Stats updated: {stats}")
    
    def updateMousePosition(self, x, y):
        """Update mouse position for particle effects"""
        op('mouse_chop')['x'] = x
        op('mouse_chop')['y'] = y
    
    def updateScrollPosition(self, scroll):
        """Update scroll position for parallax effects"""
        op('scroll_chop')['value'] = scroll
    
    def triggerSectionEffect(self, section):
        """Trigger visual effect when section becomes visible"""
        if section == 'hero':
            op('hero_trigger').pulse()
        elif section == 'players':
            op('players_trigger').pulse()
        elif section == 'stats':
            op('stats_trigger').pulse()
        
        print(f"✨ Effect triggered: {section}")
    
    def sendToWebsite(self, data):
        """Send data from TouchDesigner to website"""
        message = json.dumps(data)
        self.WebSocket.sendMessage(message)
    
    def sendVisualizationState(self):
        """Send current visualization parameters to website"""
        state = {
            'type': 'td_state',
            'fps': op('performance')['fps'],
            'particles': op('particle_count')['value'],
            'color': [op('color_r')[0], op('color_g')[0], op('color_b')[0]]
        }
        self.sendToWebsite(state)


# TouchDesigner callbacks
def onSetupParameters(scriptOp):
    """Called when component is initialized"""
    return

def onPulse(par):
    """Called when any pulse parameter is pressed"""
    return

def onValueChange(par, prev):
    """Called when any parameter value changes"""
    return

def onFrameStart(frame):
    """Called at the start of each frame"""
    # Update website every frame (or throttle to every N frames)
    if frame % 30 == 0:  # Every 30 frames (1 sec at 30fps)
        ext.TouchDesignerBridge.sendVisualizationState()
    return

def onFrameEnd(frame):
    """Called at the end of each frame"""
    return
