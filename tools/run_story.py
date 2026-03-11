import os
import json
import re
import anthropic
import sys

# --- DEFINE THE TOOLS THE AGENT CAN USE ---
# This JSON structure describes our custom tool to the Claude model.
TOOLS = [
    {
        "name": "resolve_citation",
        "description": "Resolves a citation number from a story file to get the original source text. Use this when you encounter a marker and need more context.",
        "input_schema": {
            "type": "object",
            "properties": {
                "citation_number": {
                    "type": "integer",
                    "description": "The integer number from the marker."
                }
            },
            "required": ["citation_number"]
        }
    }
]

# --- CORE INSTRUCTIONS FOR THE DEVELOPMENT AGENT ---
AGENT_CORE_INSTRUCTIONS = """
You are an expert senior full-stack developer specializing in .NET, C#, Azure, Terraform, and Blazor.
Your task is to implement the provided story file. You must follow all instructions, complete all tasks, and ensure all acceptance criteria are met.

When you encounter a `` marker in the story and require more detail or clarification, you MUST call the `resolve_citation` tool. Do not guess. After receiving the source text from the tool, use that information to proceed with the implementation.

Begin your final response directly with the code or files you are creating.
"""

def load_citation_map(map_path="citation_map.json"):
    """Loads the pre-generated citation map."""
    try:
        with open(map_path, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"ERROR: The citation map '{map_path}' was not found.")
        sys.exit(1)

def resolve_citation(citation_number, citation_map):
    """The actual implementation of our tool. It looks up the number in our map."""
    number_str = str(citation_number)
    if number_str in citation_map:
        return citation_map[number_str].strip()
    else:
        return f"Citation {citation_number} not found in the map."

def main():
    """Main function to run the agentic development workflow."""
    if len(sys.argv) < 2:
        print("Usage: python scripts/run_story.py <path_to_story_file>")
        sys.exit(1)

    story_file_path = sys.argv[1]

    try:
        with open(story_file_path, 'r') as f:
            story_content = f.read()
    except FileNotFoundError:
        print(f"ERROR: Story file not found at '{story_file_path}'")
        sys.exit(1)
        
    print("--- Loading citation map...")
    citation_map = load_citation_map()

    try:
        client = anthropic.Anthropic()
        
        print("--- Sending initial prompt to Claude...")
        # The initial message list only contains the user's request
        message_list = [{"role": "user", "content": story_content}]

        # First call to the API
        response = client.messages.create(
            model="claude-3-opus-20240229",
            max_tokens=4096,
            system=AGENT_CORE_INSTRUCTIONS,
            tools=TOOLS,
            messages=message_list
        )

        # Loop to handle potential tool calls
        while response.stop_reason == "tool_use":
            tool_results = []
            for tool_call in response.content:
                if tool_call.type == "tool_use":
                    tool_name = tool_call.name
                    tool_input = tool_call.input
                    tool_use_id = tool_call.id
                    
                    print(f"\n--- Claude is calling tool: {tool_name} with input: {tool_input} ---")

                    if tool_name == "resolve_citation":
                        citation_number = tool_input.get("citation_number")
                        result = resolve_citation(citation_number, citation_map)
                        
                        tool_results.append({
                            "type": "tool_result",
                            "tool_use_id": tool_use_id,
                            "content": result
                        })

            # Append the original model response and our tool results to the message list
            message_list.append({"role": response.role, "content": response.content})
            message_list.append({"role": "user", "content": tool_results})
            
            print("--- Sending tool results back to Claude for final answer...")
            # Second call to the API with the tool results
            response = client.messages.create(
                model="claude-3-opus-20240229",
                max_tokens=4096,
                system=AGENT_CORE_INSTRUCTIONS,
                tools=TOOLS,
                messages=message_list
            )

        # Print the final response from the agent
        print("\n--- Claude's Final Response ---\n")
        final_content = "".join(block.text for block in response.content if hasattr(block, 'text'))
        print(final_content)

    except Exception as e:
        print(f"\nAn error occurred: {e}")
        print("Please ensure your ANTHROPIC_API_KEY is set and the 'anthropic' library is installed.")

if __name__ == "__main__":
    main()