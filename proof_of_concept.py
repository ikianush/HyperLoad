import socket
import time

def main():
    print("--- Starting TCP/UDP Port Sharing Test ---")
    
    # 1. Create a TCP socket and connect to a server (e.g., Google's HTTP server)
    # This simulates connecting to a Tracker via HTTP
    print("[1] Connecting to google.com:80 via TCP...")
    tcp_sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        tcp_sock.connect(("google.com", 80))
    except Exception as e:
        print(f"[ERROR] Could not connect TCP: {e}")
        return

    local_ip, local_port = tcp_sock.getsockname()
    print(f"[TCP] ESTABLISHED. Local Address: {local_ip}:{local_port}")

    # 2. Try to bind a UDP socket to the SAME local port
    print(f"[2] Attempting to bind UDP socket to {local_ip}:{local_port}...")
    udp_sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    
    try:
        # In some OSs, you might need SO_REUSEADDR, but usually for different protocols it's fine by default
        # or depends on the specific OS stack implementation.
        # Let's try without options first.
        udp_sock.bind((local_ip, local_port))
        print(f"[UDP] SUCCESS! Bound to {local_ip}:{local_port}")
        print(f"\n[CONCLUSION] It IS possible to receive UDP traffic on the same port ({local_port}) used for the TCP connection.")
    except OSError as e:
        print(f"[ERROR] Failed to bind UDP: {e}")
        print("Note: Some OSs might require SO_REUSEADDR even for different protocols, though rare for TCP vs UDP.")

    print("\n[INFO] Sockets are open. You can check 'netstat -an | grep " + str(local_port) + "' in another terminal.")
    print("Press Enter to close sockets and exit...")
    input()
    
    tcp_sock.close()
    udp_sock.close()
    print("Sockets closed.")

if __name__ == "__main__":
    main()
